import { cache } from "react";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { dal } from "@/lib/dal";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { ArticleSections, ArticleContent, headingId } from "@/features/blog/components/article-sections";
import { ReadingProgress, ArticleToc } from "@/features/blog/components/article-reader-ui";
import { ArticleViewCounter } from "@/features/blog/components/article-view-counter";
import { CourseCallout } from "@/features/blog/components/course-callout";
import { type ArticleAuthor } from "@/features/blog/components/article-byline";
import { ArticleHero } from "@/features/blog/components/article-hero";
import { RelatedCourseLinks } from "@/features/blog/components/related-course-links";
import { articleMetadata } from "@/features/blog/lib/article-metadata";
import { articleJsonLd } from "@/features/blog/lib/article-structured-data";
import { splitAtSecondHeading } from "@/features/blog/lib/split-sections";
import { relatedPosts } from "@/features/blog/lib/related-posts";
import { geoPagesCiting } from "@/features/marketing/lib/geo-course-pages";
import { RelatedArticles } from "@/features/blog/components/related-articles";

// Memoize per request so generateMetadata + the page share one fetch.
const getArticle = cache((slug: string) => dal.blog.fetchArticleBySlug(slug));

/*
 * Articles change rarely, so they are prerendered and then held for a day. An
 * edit does not wait that long: the `blog` cache tag is cleared on save, and
 * this window only covers an edit made while the site was unreachable.
 */
export const revalidate = 86400;

/**
 * Prerender every published article.
 *
 * Without this the route is built on demand, which is why these pages were
 * served dynamically — not because anything on them needs a request. Each post
 * exists in exactly one language, so the locale comes from the post itself
 * rather than the cross-product of locales and slugs.
 */
export async function generateStaticParams() {
  const res = await dal.blog.fetchPublicArticles({ limit: 500 });
  const posts = res.ok ? res.data.data : [];
  return posts
    .filter((p) => !!p.slug)
    .map((p) => ({ locale: p.language === "ar" ? "ar" : "en", slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const res = await getArticle(slug);
  if (!res.ok) return {};
  const post = res.data;
  // Matches the page: no metadata for a locale the article does not exist in.
  if (locale !== (post.language === "ar" ? "ar" : "en")) return {};
  return articleMetadata(post);
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const res = await getArticle(slug);
  if (!res.ok || !res.data) notFound();
  const post = res.data;

  /*
   * An article exists in one language. Serving the English text under /ar was
   * not a translation, it was the same page at a second URL — a duplicate for
   * a crawler and a broken promise to an Arabic reader. The Arabic URL is a
   * real 404 until an Arabic article with this slug exists.
   */
  const postLanguage = post.language === "ar" ? "ar" : "en";
  // An article exists in one language only. A link carrying the other locale
  // (the listings used to build /ar/blog/<english-slug>) goes to the real URL
  // instead of a 404; the canonical already names that URL.
  if (locale !== postLanguage) {
    permanentRedirect(postLanguage === "ar" ? `/ar/blog/${post.slug}` : `/blog/${post.slug}`);
  }

  /*
   * Resolve the post's author to a real faculty member with a profile page.
   *
   * The instructor lookup is the public source — it is what `/instructors/...`
   * renders from, so anything resolved here is guaranteed to have a page to
   * link to. Nothing resolves today: there are no instructor records, and no
   * post carries an `authorId`. The byline then attributes the school, exactly
   * as it does now, and no Person is invented to fill the gap.
   */
  const instructorsRes = await dal.lookups.fetchInstructors();
  const instructor = post.authorId
    ? (instructorsRes.ok ? instructorsRes.data : []).find((i) => i.id === post.authorId)
    : undefined;
  const author: ArticleAuthor | null = instructor
    ? {
        name: instructor.label,
        credentials: instructor.title,
        avatarUrl: instructor.avatarUrl,
        profilePath: `/instructors/${instructor.slug || instructor.id}`,
      }
    : null;

  // Curated (editor-picked) course links. One list fetch, then filtered — the
  // list call is already public + ISR'd, so this costs no extra round-trip per slug.
  const picked = post.relatedCourseSlugs ?? [];
  const coursesRes = picked.length ? await dal.courses.fetchCourses({ status: "published" }) : null;
  const related = picked
    .map((slug) => (coursesRes?.ok ? coursesRes.data.find((c) => c.slug === slug) : undefined))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  /*
   * The primary course gets an in-body callout instead of a card at the very
   * bottom; the rest stay in the "Related courses" list. Splitting them this way
   * means no course is linked twice from one article, so the varied anchor in
   * the callout is the anchor for that target rather than being shadowed by a
   * second exact-match title link further down.
   */
  const [primaryCourse, ...secondaryCourses] = related;

  // Market pages that cite this article, so the link runs both ways.
  const markets = geoPagesCiting(post.slug);

  /*
   * Sibling articles. One list fetch, already public + ISR-cached and shared
   * with the course pages, so this costs no extra round-trip per slug.
   */
  const allPostsRes = await dal.blog.fetchPublicArticles({ limit: 200 });
  const siblings = relatedPosts(post, allPostsRes.ok ? allPostsRes.data.data : []);

  /*
   * Insert the callout after the first major section. A link parked under the
   * tag list reads as boilerplate to both readers and crawlers; one placed
   * after the reader has finished the opening argument is contextual. An
   * article too short or too oddly laid out to have a natural break falls back
   * to rendering it after the body — still inside the article, still above the
   * tags.
   */
  const sections = post.sections ?? [];
  const split = splitAtSecondHeading(sections);
  const sectionsBefore = split?.before ?? sections;
  const sectionsAfter = split?.after ?? [];

  // Table of contents from the article's H2s (ids match the renderer's slug).
  const tocItems = (post.sections ?? [])
    .flatMap((s) => s.cols)
    .flatMap((c) => c.blocks)
    .filter((b) => b.type === "heading" && b.level === 2 && !!b.text)
    .map((b) => ({ id: headingId(b.text as string), text: b.text as string }))
    .filter((t) => t.text.toLowerCase() !== "frequently asked questions");

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <ReadingProgress targetId="article-body" />
      <ArticleViewCounter slug={slug} />
      <JsonLd data={articleJsonLd(post, locale, author)} />
      <ArticleHero post={post} locale={locale} author={author} />

      {/* Body + table-of-contents rail */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-12">
        <div id="article-body" className="min-w-0">
          {sections.length > 0 ? (
            <>
              <ArticleSections sections={sectionsBefore} />
              {primaryCourse && (
                <CourseCallout
                  course={primaryCourse}
                  postSlug={post.slug}
                  locale={locale}
                  markets={markets}
                />
              )}
              {sectionsAfter.length > 0 && <ArticleSections sections={sectionsAfter} />}
            </>
          ) : (
            <>
              <ArticleContent html={post.content} />
              {primaryCourse && (
                <CourseCallout
                  course={primaryCourse}
                  postSlug={post.slug}
                  locale={locale}
                  markets={markets}
                />
              )}
            </>
          )}

          {post.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-border/60 pt-6">
              {post.tags.map((t) => (
                <Badge key={t} variant="outline">
                  {t}
                </Badge>
              ))}
            </div>
          )}
        </div>

        <aside className="order-first lg:order-none">
          <ArticleToc items={tocItems} label={locale === "ar" ? "على هذه الصفحة" : "On this page"} />
        </aside>
      </div>

      {/* Secondary course links. The primary course is linked in-body above, so
          nothing is linked twice from one article. */}
      {secondaryCourses.length > 0 && (
        <RelatedCourseLinks courses={secondaryCourses} postSlug={post.slug} locale={locale} />
      )}
      <RelatedArticles posts={siblings} locale={locale} />
    </article>
  );
}
