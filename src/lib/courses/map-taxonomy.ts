/**
 * Maps backend taxonomy documents (categories, sub-categories, tags,
 * course-variables) to the Course Settings UI shapes. Pure + client-safe.
 */
import type { TaxonomyRow, CourseSubcategory, CourseVariable } from "@/lib/db/course-taxonomy";

function dateParts(iso?: string): { createdAt: string; createdTime: string } {
  if (!iso) return { createdAt: "—", createdTime: "" };
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { createdAt: "—", createdTime: "" };
  return {
    createdAt: d.toLocaleDateString("en-US"),
    createdTime: d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
  };
}

interface RawParent {
  _id?: string;
  nameEn?: string;
  nameAr?: string;
}

/** A backend taxonomy document (category / sub-category / tag / course-variable). */
export interface RawTaxonomy {
  _id?: string;
  id?: string;
  createdAt?: string;
  nameEn?: string;
  nameAr?: string;
  icon?: string;
  rank?: number;
  priority?: number;
  coursesCount?: number;
  courseCount?: number;
  isActive?: boolean;
  /** A populated parent document, or a bare parent id string. */
  parentCategory?: string | RawParent | null;
  parentCategoryId?: string;
  slug?: string;
  optionsEn?: string[];
  optionsAr?: string[];
}

export function toTaxonomyRow(raw: RawTaxonomy): TaxonomyRow {
  const { createdAt, createdTime } = dateParts(raw?.createdAt);
  return {
    id: raw?._id ?? raw?.id as string,
    nameEn: raw?.nameEn ?? raw?.nameAr ?? "—",
    nameAr: raw?.nameAr ?? raw?.nameEn ?? "—",
    icon: raw?.icon ?? undefined,
    rank: raw?.rank ?? raw?.priority ?? 0,
    createdAt,
    createdTime,
    courses: raw?.coursesCount ?? raw?.courseCount ?? 0,
    active: raw?.isActive ?? true,
  };
}

export function toCourseSubcategory(raw: RawTaxonomy): CourseSubcategory {
  return {
    ...toTaxonomyRow(raw),
    // `parentCategory` is a populated doc or a bare id string.
    parentId: (raw?.parentCategory as RawParent | undefined)?._id ?? raw?.parentCategory as string | undefined ?? raw?.parentCategoryId ?? "",
    parentName: (raw?.parentCategory as RawParent | undefined)?.nameEn ?? (raw?.parentCategory as RawParent | undefined)?.nameAr ?? "—",
    slug: raw?.slug ?? "",
  };
}

export function toCourseVariable(raw: RawTaxonomy): CourseVariable {
  const en: string[] = raw?.optionsEn ?? [];
  const ar: string[] = raw?.optionsAr ?? [];
  const len = Math.max(en.length, ar.length);
  return {
    id: raw?._id ?? raw?.id as string,
    nameEn: raw?.nameEn ?? raw?.nameAr ?? "—",
    nameAr: raw?.nameAr ?? raw?.nameEn ?? "—",
    options: Array.from({ length: len }, (_, i) => ({ en: en[i] ?? ar[i] ?? "", ar: ar[i] ?? en[i] ?? "" })),
  };
}
