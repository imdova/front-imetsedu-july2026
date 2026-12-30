import { dal } from "@/lib/dal";
import { listCourses as listRecordedCourses } from "@/lib/dal/recorded";
import { localeUrl } from "@/lib/seo";
import { listGeoCoursePages, geoCoursePath } from "@/features/marketing/lib/geo-course-pages";
import { listComparisonPages, comparisonPath } from "@/features/marketing/lib/comparison-pages";
import { revisionDate } from "@/features/blog/lib/revision-date";
import { openJobs } from "@/features/jobs/jobs.config";

/**
 * Shared sitemap data + XML serialisation.
 *
 * The site previously shipped one flat file of 80 English URLs. Every `/ar/`
 * page — including fully translated course pages — was absent, so Google's only
 * route to the Arabic site was the hreflang tag on the English page. That is a
 * weak discovery path, and it left the least contested market invisible by
 * omission.
 *
 * Now there is an index at `/sitemap.xml` pointing at four children:
 * `sitemap-pages`, `sitemap-courses`, `sitemap-blog` and `sitemap-ar`. Every
 * entry declares its counterpart via `xhtml:link` (en / ar / x-default).
 *
 * Splitting the Arabic URLs into their own file — rather than duplicating both
 * locales into each content file — keeps URLs unique across the index and makes
 * "how much Arabic is actually indexed" directly readable in Search Console's
 * per-sitemap report, which is the number this work exists to move.
 *
 * NOTE: these are plain route handlers, not Next's `sitemap.ts` metadata
 * convention. That convention reserves `/sitemap.xml`, and with
 * `generateSitemaps()` it serves ONLY the children at `/sitemap/<id>.xml` while
 * `/sitemap.xml` itself 404s — verified against a production build. A 404 there
 * would break `robots.txt` and drop every URL already submitted.
 */

/** Public, indexable static routes (locale-agnostic paths). */
const STATIC_PATHS = [
  "/",
  "/courses",
  "/free-courses",
  "/about",
  "/become-instructor",
  "/become-author",
  "/contact",
  "/help",
  "/blog",
  "/careers",
  "/careers/post-a-job",
  "/free-exam",
  "/graduates",
  "/instructors",
  "/lp/partnership",
  "/policy/terms",
  "/policy/enrollment",
  "/policy/refund",
  "/policy/privacy",
  "/success-stories",
];

export type SitemapLocale = "en" | "ar";

/**
 * A path, the real timestamp of the content behind it, and the locales it
 * actually exists in.
 *
 * `locales` defaults to both. It matters for the blog: all 48 articles are
 * English, but every one was being submitted twice — `/blog/x` and
 * `/ar/blog/x` — serving byte-identical English content while the hreflang tag
 * claimed one of them was Arabic. That is 48 self-inflicted duplicate titles
 * (the site-wide audit counted 50 in total, and 48 of them were this), and it
 * asks Google to index a translation that does not exist.
 */
export type SitemapRow = {
  path: string;
  lastModified?: Date;
  locales?: SitemapLocale[];
};

const BOTH_LOCALES: SitemapLocale[] = ["en", "ar"];

/** Parse an API timestamp, discarding anything unusable. */
function realDate(value?: string | null): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

/** Newest of a set of dates — for index pages that summarise other content. */
function newest(dates: (Date | undefined)[]): Date | undefined {
  const valid = dates.filter((d): d is Date => !!d);
  return valid.length ? new Date(Math.max(...valid.map((d) => d.getTime()))) : undefined;
}

/** Every indexable path, grouped the way the sitemap index splits them. */
export async function collectSitemapRows(): Promise<{
  pages: SitemapRow[];
  courses: SitemapRow[];
  blog: SitemapRow[];
}> {
  const [coursesRes, catsRes, instRes, blogRes, blogCatsRes] = await Promise.all([
    dal.courses.fetchPublishedCourses().catch(() => null),
    dal.lookups.fetchCategories().catch(() => null),
    dal.lookups.fetchInstructors().catch(() => null),
    dal.blog.fetchPublicArticles({ limit: 1000 }).catch(() => null),
    dal.blog.fetchTopics().catch(() => null),
  ]);

  const courses: SitemapRow[] = [];
  const publishedSlugs = new Set<string>();
  if (coursesRes?.ok) {
    for (const c of coursesRes.data) {
      if (c.status !== "published" || !c.slug) continue;
      publishedSlugs.add(c.slug);
      courses.push({ path: `/courses/${c.slug}`, lastModified: realDate(c.updatedAt) });
    }
  }

  /*
   * Market landing pages (`/cphq-course/egypt`). They sit with the courses
   * rather than the marketing pages because that is what they are — a course
   * page for one market. No `lastModified`: the content lives in a checked-in
   * JSON file with no publish timestamp, and inventing one would put a
   * meaningless date in front of a crawler. A page whose course is no longer
   * published is skipped, matching what the route itself does.
   *
   * Only the locales the market was actually written in are submitted. A page
   * with no Arabic version serves English at /ar/... and canonicalises to the
   * English URL, so listing the Arabic URL here would submit a URL the page
   * itself declares non-canonical — the sitemap and the canonical tag telling a
   * crawler two different things about the same address.
   */
  for (const geo of listGeoCoursePages()) {
    if (!publishedSlugs.has(geo.courseSlug)) continue;
    courses.push({
      path: geoCoursePath(geo),
      locales: geo.ar ? ["en", "ar"] : ["en"],
    });
  }

  /*
   * Comparison pages. They sit with the courses because that is what they
   * decide between, and they carry no timestamp for the same reason the market
   * pages do not — the content is a checked-in file with no publish date, and
   * inventing one would put a meaningless signal in front of a crawler.
   */
  for (const cmp of listComparisonPages()) {
    courses.push({
      path: comparisonPath(cmp),
      locales: cmp.ar ? ["en", "ar"] : ["en"],
    });
  }

  // The public list returns only PUBLISHED articles.
  const blog: SitemapRow[] = [];
  if (blogRes?.ok) {
    for (const post of blogRes.data.data) {
      if (!post.slug) continue;
      // `updatedAt` is not a revision date (see `features/blog/lib/revision-date.ts`),
      // so a post that was never edited ships its publication date instead of
      // telling the crawler it changed today.
      blog.push({
        path: `/blog/${post.slug}`,
        lastModified: realDate(revisionDate(post.publishedAt, post.updatedAt) ?? post.publishedAt),
        // Only the locale the article is actually written in.
        locales: [(post.language === "ar" ? "ar" : "en") as SitemapLocale],
      });
    }
  }

  /*
   * Index pages inherit the freshest timestamp of what they list — a real
   * signal, unlike stamping them with "now". Marketing pages and taxonomy have
   * no timestamp available, so they ship without one: a sitemap where every URL
   * changed today tells a crawler nothing and gets discounted.
   */
  const freshestCourse = newest(courses.map((r) => r.lastModified));
  const freshestPost = newest(blog.map((r) => r.lastModified));
  const derived: Record<string, Date | undefined> = {
    "/": newest([freshestCourse, freshestPost]),
    "/courses": freshestCourse,
    "/blog": freshestPost,
  };

  /*
   * The blog index and its categories are submitted only in the locales the
   * articles are written in. Submitting /ar/blog while every article is English
   * asks a crawler to index an Arabic URL that has no Arabic content behind it.
   */
  const blogLocales: SitemapLocale[] = blogRes?.ok
    ? ([...new Set(blogRes.data.data.map((p) => (p.language === "ar" ? "ar" : "en")))] as SitemapLocale[])
    : BOTH_LOCALES;

  const pages: SitemapRow[] = STATIC_PATHS.map((path) => ({
    path,
    lastModified: derived[path],
    ...(path === "/blog" ? { locales: blogLocales } : {}),
  }));

  // Our own vacancies, which are written in Arabic only.
  for (const job of openJobs()) pages.push({ path: `/jobs/${job.slug}`, locales: ["ar"] });

  if (catsRes?.ok) for (const c of catsRes.data) pages.push({ path: `/category/${c.slug || c.id}` });

  // Recorded courses: nothing is submitted until one is published.
  const recordedRes = await listRecordedCourses().catch(() => null);
  if (recordedRes?.ok && recordedRes.data.length) {
    pages.push({ path: "/recorded-courses" });
    for (const c of recordedRes.data) courses.push({ path: `/recorded-courses/${c.slug}` });
  }

  /*
   * `/instructors` is in STATIC_PATHS, so the index is always submitted. Only
   * the profile pages depend on there being profiles: a faculty member's page
   * cannot exist before the record does.
   */
  if (instRes?.ok) {
    for (const i of instRes.data) pages.push({ path: `/instructors/${i.slug || i.id}` });
  }
  /*
   * Blog categories, minus the empty ones.
   *
   * `healthcare` has been live in both locales with zero articles — a heading, a
   * colour wash and nothing to read, submitted twice. The category page
   * de-indexes itself when empty (see its `generateMetadata`), and submitting a
   * URL that carries `noindex` asks the crawler to spend budget confirming it
   * should ignore the page. Posts carry their category by name, which is what
   * the landing page matches on too.
   */
  if (blogCatsRes?.ok) {
    const postsPerCategory = new Map<string, number>();
    if (blogRes?.ok) {
      for (const post of blogRes.data.data) {
        const name = (post.category ?? "").trim();
        if (name) postsPerCategory.set(name, (postsPerCategory.get(name) ?? 0) + 1);
      }
    }
    for (const c of blogCatsRes.data) {
      if (!c.slug) continue;
      // A failed article fetch must not empty the sitemap: with no counts at
      // all, fall back to submitting every category as before.
      const known = postsPerCategory.size > 0;
      if (known && (postsPerCategory.get((c.name ?? "").trim()) ?? 0) === 0) continue;
      pages.push({ path: `/blog/category/${c.slug}`, locales: blogLocales });
    }
  }

  /*
   * Career Hub listings, in the one language each is written in. Closed and
   * expired listings are absent because the public API no longer returns them.
   * The API caps a page at 50, so this walks the pages (bounded).
   */
  for (let page = 1; page <= 20; page++) {
    const res = await dal.careerHub.fetchJobs({ page, limit: 50 }).catch(() => null);
    if (!res?.ok) break;
    for (const job of res.data.data) {
      /*
       * The public API already drops closed and expired listings, but a job
       * that expires between two crawls would otherwise sit in the sitemap
       * until the next build. Checking the dates here costs nothing and keeps
       * the sitemap honest even if that API behaviour ever changes.
       */
      const expired = job.expiresAt ? new Date(job.expiresAt).getTime() < Date.now() : false;
      if (expired || (job.status && job.status !== "published")) continue;
      pages.push({
        path: `/careers/${job.slug}`,
        // The record's own timestamp, never the build time — a sitemap where
        // everything changed today tells a crawler nothing.
        lastModified: realDate(job.updatedAt ?? job.postedAt),
        locales: [job.language === "ar" ? "ar" : "en"],
      });
    }
    if (page * 50 >= res.data.total) break;
  }

  /*
   * Free-lecture detail pages are deliberately absent. They are noindexed (lead
   * capture, not search assets) and several duplicate the H1 of a paid course
   * page — submitting a noindexed URL only asks Google to crawl something it is
   * then told to drop. The `/free-courses` index above stays.
   */
  return { pages, courses, blog };
}

/** XML-escape a URL or text node. */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Serialise rows into a urlset for one locale, with hreflang alternates on every
 * entry pointing at both locales plus `x-default`.
 */
export function urlsetXml(rows: SitemapRow[], locale: SitemapLocale): string {
  const urls = rows
    // A row is absent from a locale's file when the content does not exist in it.
    .filter((row) => (row.locales ?? BOTH_LOCALES).includes(locale))
    .map((row) => {
      const locales = row.locales ?? BOTH_LOCALES;
      const en = esc(localeUrl(row.path, "en"));
      const ar = esc(localeUrl(row.path, "ar"));
      const self = locale === "ar" ? ar : en;
      /*
       * Alternates only for locales that exist. Declaring an `ar` alternate for
       * an English-only article tells Google there is a translation to index,
       * and what it finds there is the English text over again.
       */
      const alternates =
        (locales.includes("en") ? `    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>\n` : "") +
        (locales.includes("ar") ? `    <xhtml:link rel="alternate" hreflang="ar" href="${ar}"/>\n` : "") +
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${locales.includes("en") ? en : ar}"/>\n`;
      return (
        `  <url>\n` +
        `    <loc>${self}</loc>\n` +
        (row.lastModified ? `    <lastmod>${row.lastModified.toISOString()}</lastmod>\n` : "") +
        alternates +
        `  </url>\n`
      );
    })
    .join("");

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"` +
    ` xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    urls +
    `</urlset>\n`
  );
}

/** Standard response wrapper for a sitemap document. */
export function xmlResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      // Re-generated hourly at the edge; crawlers are not latency-sensitive.
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
