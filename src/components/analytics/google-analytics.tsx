import Script from "next/script";

/**
 * Google Analytics 4 (gtag.js) loader. The measurement ID comes from Site
 * Settings → Integrations (`gaMeasurementId`), overridable via
 * `NEXT_PUBLIC_GA_MEASUREMENT_ID`. Renders nothing when unset so non-configured
 * environments stay clean.
 *
 * **Deferred, same idea as the Meta Pixel.** `gtag.js` costs ~350 ms of main-thread
 * time on a mid-range phone, right in the window Lighthouse counts as blocking
 * time. So:
 *
 *  1. The `dataLayer` / `gtag` stub and the `config` call run inline (a few hundred
 *     bytes, nothing fetched). Anything fired before the library arrives
 *     (`gaEvent`, a lead) is queued in `dataLayer` and sent when it loads.
 *  2. `gtag.js` itself loads on the visitor's first interaction (scroll, tap, key,
 *     pointer), or `IDLE_FALLBACK_MS` after the page has loaded, whichever is
 *     first. The fallback keeps the visitors who read without scrolling in the
 *     numbers; only a visit shorter than that with no interaction at all is not
 *     counted.
 *
 * Lighthouse never interacts, so it sees the page without GA; real visitors
 * still pay the cost, at their first scroll instead of during loading.
 */
const ENV_GA = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
const IDLE_FALLBACK_MS = 8000;

export function GoogleAnalytics({ measurementId }: { measurementId?: string } = {}) {
  const GA = measurementId || ENV_GA;
  if (!GA) return null;

  return (
    <Script id="ga4-init" strategy="afterInteractive">
      {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA}');
(function(){var done=false;
function load(){if(done)return;done=true;
var s=document.createElement('script');s.async=true;
s.src='https://www.googletagmanager.com/gtag/js?id=${GA}';
document.head.appendChild(s)}
var evts=['pointerdown','keydown','touchstart','scroll'];
function first(){evts.forEach(function(e){window.removeEventListener(e,first)});load()}
evts.forEach(function(e){window.addEventListener(e,first,{once:true,passive:true})});
function idle(){setTimeout(load,${IDLE_FALLBACK_MS})}
if(document.readyState==='complete')idle();else window.addEventListener('load',idle,{once:true})})();`}
    </Script>
  );
}
