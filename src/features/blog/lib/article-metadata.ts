import type { Metadata } from "next";

import type { BlogPost } from "@/types/blog";
import { SITE_URL, localeUrl, metaDescription } from "@/lib/seo";
import { blogTitle } from "@/lib/seo-titles";

/** Title, description, canonical and social card of one article, in its own language. */
export function articleMetadata(post: BlogPost): Metadata {
  const title = blogTitle(post);
  const description = post.seoDescription || metaDescription(post.excerpt, title);
  const ogImage = post.coverImageUrl || `${SITE_URL}/blog/${post.slug}/og`;

  /*
   * Blog routes emitted a bare self-canonical and no hreflang at all, unlike
   * every course and category route.
   *
   * The naive fix — copy `seoAlternates` and emit en/ar/x-default — would be
   * wrong here. Course pages genuinely exist in both locales; articles do not.
   * All 48 are `language: "en"`, and `/ar/blog/<slug>` serves that same English
   * text. Declaring an `ar` alternate would advertise a translation that does
   * not exist, and Google would find the English article again.
   *
   * So the article's own language decides: the canonical always points at the
   * URL for the locale the article is actually written in, which makes
   * `/ar/blog/<slug>` consolidate into `/blog/<slug>` instead of competing with
   * it as a duplicate. `languages` lists only locales the article exists in —
   * one entry today, and automatically two once a translated post is stored.
   */
  const postLocale = post.language === "ar" ? "ar" : "en";
  const canonical = localeUrl(`/blog/${post.slug}`, postLocale);
  const url = canonical;

  return {
    // Absolute: the title is the keyword, and the layout's brand suffix would
    // push a 50-character title past the 60 where Google starts cutting it.
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: {
        [postLocale]: canonical,
        "x-default": canonical,
      },
    },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      images: [ogImage],
      publishedTime: post.publishedAt,
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}
