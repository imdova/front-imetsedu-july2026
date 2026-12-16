import type { CourseRow } from "@/types";
import { dal } from "@/lib/dal";
import { localeUrl } from "@/lib/seo";

/** The faculty profile and supporting articles of one course. */
export async function loadCourseExtras(course: CourseRow, locale: string) {
  /*
   * Link the course's instructor block to a real faculty profile when one
   * matches, so `CourseInstance.instructor` can reference that Person by id
   * instead of carrying a second, unlinked copy of them. No match ⇒ the name is
   * emitted inline and nothing claims a profile page that does not exist.
   */
  const facultyRes = await dal.lookups.fetchInstructors();
  const faculty = (facultyRes.ok ? facultyRes.data : []).find(
    (i) =>
      !!course.instructorProfile?.name &&
      i.label.trim().toLowerCase() === course.instructorProfile.name.trim().toLowerCase(),
  );
  const instructorProfileUrl = faculty
    ? localeUrl(`/instructors/${faculty.slug || faculty.id}`, locale)
    : undefined;

  /*
   * Supporting articles, by reverse lookup on the blog's `relatedCourseSlugs`.
   * Linking ran one way — 48 posts pointed at courses and no course pointed
   * back — so each topic cluster had a hub page that was not actually a hub.
   *
   * Same-locale only: an Arabic course page linking out to English articles is
   * a cross-locale link, so the block simply does not render until Arabic posts
   * exist. Posts with no `language` are treated as English, which is what the
   * backend stores today.
   */
  const articlesRes = await dal.blog.fetchPublicArticles({ limit: 200 });
  const knowledgeArticles = (articlesRes.ok ? articlesRes.data.data : [])
    .filter((p) => (p.language || "en") === locale && (p.relatedCourseSlugs ?? []).includes(course.slug))
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""))
    .slice(0, 6)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      category: p.category,
      readingMinutes: p.readingMinutes,
      publishedAt: p.publishedAt,
    }));
  return { instructorProfileUrl, knowledgeArticles };
}
