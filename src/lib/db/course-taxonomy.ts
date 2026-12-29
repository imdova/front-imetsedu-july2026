/**
 * Course taxonomy mock data — the four tabs of Course Settings: categories,
 * sub-categories, tags and course variables. Self-contained so the existing
 * lookups/admin category seeds stay untouched. UI reaches this via the DAL.
 */

export interface TaxonomyRow {
  id: string;
  nameEn: string;
  nameAr: string;
  icon?: string;
  rank: number;
  createdAt: string;
  createdTime: string;
  courses: number;
  active: boolean;
}

export interface CourseSubcategory extends TaxonomyRow {
  parentId: string;
  parentName: string;
  slug?: string;
}

/** Each option carries both an Arabic and an English label. */
export interface VariableOption {
  ar: string;
  en: string;
}
export interface CourseVariable {
  id: string;
  nameEn: string;
  nameAr: string;
  options: VariableOption[];
}

