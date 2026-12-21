import Script from "next/script";

/**
 * Microsoft Clarity (heatmaps + session recording). Project ID is overridable
 * via `NEXT_PUBLIC_CLARITY_ID`; falls back to the configured default. Injected
 * with `next/script` (App Router manages <head>). Renders nothing when unset.
 *
 * **Deferred to the first interaction** (scroll, tap, key, pointer), like the Meta
 * Pixel: `clarity.js` costs ~240 ms of main-thread time on a mid-range phone. The
 * inline `clarity` stub queues any call made before it loads. A visit with no
 * interaction at all is not recorded, which is no loss for heatmaps and replays.
 */
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "xt3h8pqltv";

export function MicrosoftClarity({ projectId }: { projectId?: string } = {}) {
  const ID = projectId || CLARITY_ID;
  if (!ID) return null;

  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        var done=false;
        function load(){if(done)return;done=true;
          var t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          var y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)}
        var evts=['pointerdown','keydown','touchstart','scroll'];
        function first(){evts.forEach(function(e){c.removeEventListener(e,first)});load()}
        evts.forEach(function(e){c.addEventListener(e,first,{once:true,passive:true})});
    })(window, document, "clarity", "script", "${ID}");`}
    </Script>
  );
}
