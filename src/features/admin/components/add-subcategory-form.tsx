"use client";

import * as React from "react";
import { useTranslations } from "next-intl";

import { dal } from "@/lib/dal";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TaxonomyForm, slugify, type TaxonomyInitial } from "./taxonomy-form";

export type SubcategoryInitial = TaxonomyInitial & { parentCategory?: string };

interface AddSubcategoryFormProps {
  subcategoryId?: string;
  initial?: SubcategoryInitial;
  parentCategories: { id: string; name: string }[];
}

export function AddSubcategoryForm({ subcategoryId, initial, parentCategories }: AddSubcategoryFormProps) {
  const t = useTranslations("Admin");
  const [parentId, setParentId] = React.useState(initial?.parentCategory ?? "");

  return (
    <TaxonomyForm
      isEdit={Boolean(subcategoryId)}
      initial={initial}
      onReset={() => setParentId(initial?.parentCategory ?? "")}
      lead={
        <div className="space-y-1.5">
          <Label>
            {t("csColParent")} <span className="text-destructive">*</span>
          </Label>
          <Select value={parentId} onValueChange={setParentId}>
            <SelectTrigger>
              <SelectValue placeholder={t("csColParent")} />
            </SelectTrigger>
            <SelectContent>
              {parentCategories.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      }
      save={({ nameEn, nameAr, slug, ...rest }) => {
        const input = { nameEn, nameAr, slug: slug || slugify(nameEn), parentCategory: parentId, ...rest };
        return subcategoryId
          ? dal.courseTaxonomy.updateCourseSubcategory(subcategoryId, input)
          : dal.courseTaxonomy.createCourseSubcategory(input);
      }}
    />
  );
}
