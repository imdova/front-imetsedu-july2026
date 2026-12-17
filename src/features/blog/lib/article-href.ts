/**
 * The URL an article is served at. An article exists in one language only, at
 * that language's URL: `/blog/<slug>` for English, `/ar/blog/<slug>` for Arabic.
 *
 * Listings must link here rather than through the locale-aware `Link` with a
 * bare `/blog/<slug>`: that prefixes the PAGE's locale, so an English article on
 * the Arabic blog list became `/ar/blog/<slug>`, which is not served. Passing
 * `locale="en"` to `Link` is no better, it writes `/en/blog/...` and costs a
 * redirect. Use this with plain `next/link`.
 */
export function articleHref(slug: string, language?: string | null): string {
  return language === "ar" ? `/ar/blog/${slug}` : `/blog/${slug}`;
}
