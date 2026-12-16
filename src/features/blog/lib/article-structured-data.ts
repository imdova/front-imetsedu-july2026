import type { BlogPost } from "@/types/blog";
import { SITE_URL, SITE_NAME, localeUrl, breadcrumbLd, personRef, ORGANIZATION_ID } from "@/lib/seo";
import type { ArticleAuthor } from "@/features/blog/components/article-byline";

/** BlogPosting, FAQPage (when the article has FAQ blocks) and breadcrumbs. */
export function articleJsonLd(post: BlogPost, locale: string, author: ArticleAuthor | null) {
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImageUrl || `${SITE_URL}/blog/${post.slug}/og`,
    datePublished: post.publishedAt,
    /*
     * `dateModified` is "most recently modified", and for an article published
     * and never touched again that is its publication date — so this emits the
     * stored value rather than omitting the field. That only became honest once
     * `updatedAt` stopped being bumped by page views and the 48 posts were
     * backfilled; see `revision-date.ts` for that history.
     *
     * The *visible* "last updated" line stays gated behind `revisionDate()`:
     * structured data wants the true timestamp, but telling a reader a page was
     * updated on the day it was published is noise.
     */
    dateModified: post.updatedAt || post.publishedAt,
    inLanguage: post.language || locale,
    keywords: post.tags?.length ? post.tags.join(", ") : undefined,
    articleSection: post.category || undefined,
    /*
     * A named, credentialed author is a real quality signal on health content,
     * so when one resolves we point at their Person node by id rather than
     * inlining a copy — the same entity is then referenced from their profile
     * page and from any course they teach.
     *
     * With no author record we attribute the school, which is accurate and is
     * what the site does today. A `Person` here with the organisation's name in
     * it would be a fabricated human being, which on YMYL content is the single
     * worst thing this page could claim.
     */
    author: author
      ? personRef(localeUrl(author.profilePath!, locale))
      : // The school itself: reference the organization node the layout already
        // emits rather than inlining a second Organization with the same name,
        // which would split one entity into two in the graph.
        !post.authorName || post.authorName === SITE_NAME
        ? { "@id": ORGANIZATION_ID }
        : { "@type": "Organization", name: post.authorName },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: localeUrl(`/blog/${post.slug}`, locale),
  };

  // GEO/SEO: surface every FAQ block as FAQPage structured data so search and
  // AI answer engines can cite the Q&A directly.
  const faqs = (post.sections ?? [])
    .flatMap((s) => s.cols)
    .flatMap((c) => c.blocks)
    .filter((b) => b.type === "faq")
    .flatMap((b) => b.faqs ?? []);
  const faqLd = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const crumb = breadcrumbLd([
    { name: locale === "ar" ? "الرئيسية" : "Home", url: localeUrl("/", locale) },
    { name: locale === "ar" ? "المدونة" : "Blog", url: localeUrl("/blog", locale) },
    { name: post.title, url: localeUrl(`/blog/${post.slug}`, locale) },
  ]);

  return [articleLd, ...(faqLd ? [faqLd] : []), crumb];
}
