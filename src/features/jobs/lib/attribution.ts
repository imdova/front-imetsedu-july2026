/** Where an applicant came from, remembered for the rest of the visit. */
export interface Attribution {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  referrer: string;
}

const KEY = "imets_job_attribution";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

export function readAttribution(): Attribution | null {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Attribution | null;
  } catch {
    return null;
  }
}

/**
 * The first page of the visit sets the referrer; a later link carrying UTM
 * values replaces those.
 */
export function captureAttribution(): Attribution {
  const params = new URLSearchParams(window.location.search);
  const stored = readAttribution();
  const tagged = UTM.some((k) => params.get(k));
  const next: Attribution = {
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
    referrer: stored?.referrer ?? document.referrer.slice(0, 500),
  };
  for (const key of UTM) {
    next[key] = tagged ? (params.get(key) ?? "").slice(0, 200) : (stored?.[key] ?? "");
  }
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked; the application still goes through.
  }
  return next;
}
