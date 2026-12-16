"use client";

import { dal } from "@/lib/dal";
import { TaxonomyForm, type TaxonomyInitial } from "./taxonomy-form";

export type CategoryInitial = TaxonomyInitial;

interface AddCategoryFormProps {
  /** When provided the form PATCHes the existing category instead of POSTing. */
  categoryId?: string;
  initial?: CategoryInitial;
}

export function AddCategoryForm({ categoryId, initial }: AddCategoryFormProps = {}) {
  return (
    <TaxonomyForm
      strict
      isEdit={Boolean(categoryId)}
      initial={initial}
      save={(input) =>
        categoryId
          ? dal.courseTaxonomy.updateCourseCategory(categoryId, input)
          : dal.courseTaxonomy.createCourseCategory(input)
      }
    />
  );
}
