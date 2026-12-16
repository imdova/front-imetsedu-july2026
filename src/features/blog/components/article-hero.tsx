import Image from "next/image";
import { ChevronRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { SITE_NAME } from "@/lib/seo";
import type { BlogPost } from "@/types/blog";
import { ArticleByline, type ArticleAuthor } from "@/features/blog/components/article-byline";
import { revisionDate } from "@/features/blog/lib/revision-date";

/** Breadcrumb, title block with byline, and cover image. */
export function ArticleHero({
  post,
  locale,
  author,
}: {
  post: BlogPost;
  locale: string;
  author: ArticleAuthor | null;
}) {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground"
      >
        <Link href="/" className="hover:text-foreground">
          {locale === "ar" ? "الرئيسية" : "Home"}
        </Link>
        <ChevronRight className="size-3.5 rtl:rotate-180" />
        <Link href="/blog" className="hover:text-foreground">
          {locale === "ar" ? "المدونة" : "Blog"}
        </Link>
        <ChevronRight className="size-3.5 rtl:rotate-180" />
        <span className="line-clamp-1 text-foreground">{post.title}</span>
      </nav>

      {/* Hero header */}
      <header className="mt-4 overflow-hidden rounded-3xl bg-gradient-to-br from-primary/[0.09] via-primary/[0.03] to-transparent p-6 ring-1 ring-primary/10 sm:p-9">
        {post.category && (
          <Badge variant="secondary" className="mb-3">
            {post.category}
          </Badge>
        )}
        <h1 className="font-heading text-3xl font-bold leading-[1.15] tracking-tight text-balance sm:text-[2.6rem]">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
        )}
        <div className="mt-5">
          <ArticleByline
            author={author}
            organisationName={post.authorName || SITE_NAME}
            publishedAt={post.publishedAt}
            updatedAt={revisionDate(post.publishedAt, post.updatedAt)}
            readingMinutes={post.readingMinutes}
            locale={locale}
          />
        </div>
      </header>

      {post.coverImageUrl && (
        <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-3xl bg-muted">
          <Image
            src={post.coverImageUrl}
            alt={post.title}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </div>
      )}
    </>
  );
}
