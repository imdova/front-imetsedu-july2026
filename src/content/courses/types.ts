/** Shapes of the long-form content the course detail page renders. */

export type CareerRole = {
  title: string;
  /** One line on what the role does. Optional — a title-only rung is valid. */
  description?: string;
};
export type CareerOpportunity = {
  title: string;
  /** One-line role description — keeps the card scannable but richer. */
  description: string;
  /** e.g. "Mid–Senior Level" */
  level: string;
  emoji: string;
};
export type FaqItem = { q: string; a: string; group?: string };
export type FaqGroup = { title: string; items: FaqItem[] };
/**
 * A Knowledge Center topic group (one numbered timeline card). `key` matches the
 * `group` on the `knowledgeCenter` FaqItems that belong to it; `emoji` is the
 * per-topic icon (emojis, not lucide, so the data can cross the server→client
 * boundary). Order in the array = order of the cards.
 */
export type KnowledgeGroup = {
  key: string;
  en: string;
  ar: string;
  emoji: string;
  /**
   * Optional "read more" link out to the blog cluster. The Knowledge Center is
   * the highest-value internal-linking real estate on a course page and was
   * inert plain text — every article linked in, nothing linked out.
   */
  link?: { href: string; en: string; ar: string };
};
export type SeoSection = {
  heading: string;
  body: string;
  /**
   * Contextual links rendered under the body — the one place bundled copy can
   * point at another course page with an anchor chosen for the target, rather
   * than another "Related courses" card row.
   */
  links?: { label: string; href: string }[];
  /**
   * Optional facts table rendered open beneath the body. Facts in a clean table
   * under a question-shaped H2 is the standard featured-snippet pattern — which
   * is why these blocks are never collapsed.
   */
  table?: { head: string[]; rows: string[][] };
  /** Optional H3 sub-blocks (e.g. one per country in the geography section). */
  subs?: { heading: string; body: string }[];
  /** Source/verification line. Factual blocks must date-stamp and cite. */
  note?: { text: string; href?: string; label?: string };
};
export type CourseReview = {
  name: string;
  role: string;
  country: string;
  rating: number;
  text: string;
};

/** A persona card under "Who This Program Is For" — `why` expands on click. */
export type AudiencePersona = { emoji: string; label: string; why: string };

export type CourseContent = {
  /**
   * Curated persona cards. `null` ⇒ fall back to the chip rail parsed from the
   * course record's `whoCanAttend` copy.
   */
  audience: AudiencePersona[] | null;
  /**
   * Short "About this diploma" — one paragraph only. `null` ⇒ fall back to
   * the course DB description.
   */
  about: { summary: string; more: string[]; links?: { label: string; href: string }[] } | null;
  /**
   * Grouped FAQ (Before Enrollment / During Learning / Certification).
   * When set, replaces the flat default list on the detail page.
   */
  faqs: FaqGroup[] | null;
  /**
   * "Knowledge Center" — an SEO accordion of long (200–300 word) educational
   * answers, all server-rendered so the copy lives in the page HTML while the
   * UI stays short and scannable (each item collapsed by default). Builds
   * topical authority without spinning up extra pages. Optional; omit for most
   * courses.
   */
  knowledgeCenter?: FaqItem[] | null;
  /**
   * Ordered topic groups for the Knowledge Center timeline (label + emoji per
   * card). Each group's `key` matches the `group` on its `knowledgeCenter`
   * items. Program-specific, so every course frames its own topics/icons.
   */
  knowledgeGroups?: KnowledgeGroup[] | null;
  /** Knowledge Center H2 (keyword-first, already localized). */
  knowledgeTitle?: string | null;
  /** One-line intro under the Knowledge Center H2 (already localized). */
  knowledgeIntro?: string | null;
  /** Knowledge Center closing CTA heading (already localized). */
  knowledgeCta?: string | null;
  /**
   * Conversion-focused "Program & Enrollment" FAQ (sales questions) shown as the
   * left column beside the Knowledge Center. Optional; omit for most courses.
   */
  salesFaq?: FaqItem[] | null;
  /**
   * Course-specific "What You'll Learn" outcomes. Empty ⇒ course record.
   */
  outcomes: string[];
  /** Ordered career ladder (roadmap). */
  careerRoles: CareerRole[];
  /** Role cards under Career Growth. */
  careerOpportunities: CareerOpportunity[];
  /** One-line demand statement under Career Growth. */
  demandLine: string;
  /**
   * H2 overrides that carry the page's target keyword. `null` ⇒ the generic
   * headings ("What You'll Learn", "Career Outcomes", …), which say nothing
   * about what the page is actually about.
   */
  headings: {
    whyChoose: string;
    audience: string;
    learn: string;
    careers: string;
    /** Overrides the title-derived "Why This Diploma Matters". */
    about?: string;
  } | null;
  /**
   * Bundled "Continue Your Professional Journey" slugs, used when the course
   * record carries no `relatedCourseSlugs`. Must be real published slugs —
   * linking to a 404 is worse than not linking.
   */
  relatedSlugs: string[];
  /**
   * Closing CTA copy. `null` ⇒ the generic healthcare line.
   *
   * Worth having per course: the old default closed every page with "prepare
   * for management roles in hospitals" — hospital-management copy ending an
   * infection-control page.
   */
  finalCta: { heading: string; body: string } | null;
  /**
   * "Why This Diploma?" — six cards that absorb Why Choose + Benefits + Why Study.
   * Prefer this over stacking separate "why" sections.
   */
  whyThisDiploma: { title: string; body: string }[];
  /** @deprecated Prefer whyThisDiploma — kept for admin-mapped Why Choose fallback. */
  whyChoose: { title: string; body: string }[];
  /** Extra SEO prose — leave empty when FAQ + About cover the intent. */
  seoSections: SeoSection[];
  /**
   * REMOVED as a content source. Reviews may only come from the course record
   * (admin form → Media & Reviews, consented rows). This used to hold six
   * invented named testimonials that every course rendered as real student
   * feedback. Kept optional purely so older callers still typecheck; nothing
   * reads it, and nothing may repopulate it.
   *
   * @deprecated Never populate. See `course.textReviews`.
   */
  reviews?: never[];
  /**
   * Page meta overrides (bespoke courses). When set, wins over CMS SEO and
   * course title fallbacks. Use a full branded title — layout template is skipped
   * via `absolute`.
   */
  pageSeo?: {
    metaTitleEn: string;
    metaTitleAr: string;
    metaDescriptionEn: string;
    metaDescriptionAr: string;
  };
};
