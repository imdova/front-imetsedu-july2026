"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export type CategoryFaq = {
  questionEn?: string;
  questionAr?: string;
  answerEn?: string;
  answerAr?: string;
};
export type CategoryFaqRow = { qEn: string; qAr: string; aEn: string; aAr: string };

export const toFaqRows = (faqs: CategoryFaq[] = []): CategoryFaqRow[] =>
  faqs.map((f) => ({
    qEn: f.questionEn ?? "",
    qAr: f.questionAr ?? "",
    aEn: f.answerEn ?? "",
    aAr: f.answerAr ?? "",
  }));

/** The API requires both languages, so a box left empty takes the other language's text. */
export const fromFaqRows = (rows: CategoryFaqRow[]) =>
  rows
    .map((r) => ({
      questionEn: r.qEn.trim() || r.qAr.trim(),
      questionAr: r.qAr.trim() || r.qEn.trim(),
      answerEn: r.aEn.trim() || r.aAr.trim(),
      answerAr: r.aAr.trim() || r.aEn.trim(),
    }))
    .filter((f) => f.questionEn || f.answerEn);

/** FAQ editor of the course category and subcategory forms: one box per language. */
export function CategoryFaqFields({
  rows,
  onChange,
}: {
  rows: CategoryFaqRow[];
  onChange: React.Dispatch<React.SetStateAction<CategoryFaqRow[]>>;
}) {
  const t = useTranslations("Admin");
  const set = (i: number, patch: Partial<CategoryFaqRow>) =>
    onChange((all) => all.map((r, idx) => (idx === i ? { ...r, ...patch } : r)));
  const field = (i: number, key: keyof CategoryFaqRow, label: string) => ({
    value: rows[i][key],
    placeholder: label,
    "aria-label": label,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      set(i, { [key]: e.target.value }),
  });

  return (
    <>
      {rows.map((_, i) => (
        <div key={i} className="grid gap-2 rounded-lg border p-3 sm:grid-cols-2">
          <Input dir="ltr" {...field(i, "qEn", t("catFaqQuestionEn"))} />
          <Input dir="rtl" {...field(i, "qAr", t("catFaqQuestionAr"))} />
          <Textarea dir="ltr" className="min-h-20" {...field(i, "aEn", t("catFaqAnswerEn"))} />
          <Textarea dir="rtl" className="min-h-20" {...field(i, "aAr", t("catFaqAnswerAr"))} />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-9 justify-self-end text-destructive sm:col-span-2"
            onClick={() => onChange((all) => all.filter((_, idx) => idx !== i))}
          >
            <X className="size-4" />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="gap-1.5 text-primary"
        onClick={() => onChange((all) => [...all, { qEn: "", qAr: "", aEn: "", aAr: "" }])}
      >
        <Plus className="size-4" />
        {t("catAddFaq")}
      </Button>
    </>
  );
}
