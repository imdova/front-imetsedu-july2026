import { countryOf, professionOf, trackOf } from "@/features/career-hub/lib/career-taxonomy";

export const PATH = "/careers";
export const PAGE_SIZE = 20;

export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;

export function readFilters(sp: Record<string, string | string[] | undefined>) {
  const country = one(sp.country);
  const profession = one(sp.profession);
  const track = one(sp.track);
  return {
    // Unknown values are dropped rather than sent — the API would reject them with a 400.
    country: countryOf(country) ? country : undefined,
    profession: professionOf(profession) ? profession : undefined,
    track: trackOf(track) ? track : undefined,
    q: one(sp.q)?.slice(0, 100),
    page: Math.max(1, Number(one(sp.page)) || 1),
  };
}

export type JobFilters = ReturnType<typeof readFilters>;

/** Links to the listing for the current filters: one changing a filter, one changing the page. */
export function jobLinks(f: JobFilters) {
  /** Link to this page with some filters changed, dropping paging. */
  const hrefWith = (patch: Partial<Record<"country" | "profession" | "track" | "q", string | undefined>>) => {
    const next = { country: f.country, profession: f.profession, track: f.track, q: f.q, ...patch };
    const qs = new URLSearchParams(
      Object.entries(next).filter((e): e is [string, string] => !!e[1]),
    ).toString();
    return `${PATH}${qs ? `?${qs}` : ""}#openings`;
  };
  const pageHref = (page: number) => {
    const qs = new URLSearchParams(
      Object.entries({
        country: f.country,
        profession: f.profession,
        track: f.track,
        q: f.q,
        page: page > 1 ? String(page) : undefined,
      }).filter((e): e is [string, string] => !!e[1]),
    ).toString();
    return `${PATH}${qs ? `?${qs}` : ""}#openings`;
  };

  return { hrefWith, pageHref };
}

export type JobLinks = ReturnType<typeof jobLinks>;
