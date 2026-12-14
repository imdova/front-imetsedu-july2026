"use client";

import * as React from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";

import { useRouter } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ImageUpload } from "@/components/shared/image-upload";
import { Field, NativeSelect, Panel, useAction } from "./shared";

type Price = { price: string; salePrice: string };
const toText = (p?: recorded.AdminPrice): Price => ({ price: p?.price ? String(p.price) : "", salePrice: p?.salePrice ? String(p.salePrice) : "" });
const toPrice = (p: Price): recorded.AdminPrice => ({ price: Number(p.price) || 0, salePrice: p.salePrice ? Number(p.salePrice) : null });
const list = (text: string) => text.split("\n").map((l) => l.trim()).filter(Boolean);

const EMPTY_INSTRUCTOR: recorded.RecordedInstructor = { nameEn: "", nameAr: "", titleEn: "", titleAr: "", bioEn: "", bioAr: "", image: "" };

/** Without a course it creates one; with a course it saves the changes. */
export function DetailsForm({ course }: { course?: recorded.AdminCourse }) {
  const router = useRouter();
  const { busy, run } = useAction();
  const [form, setForm] = React.useState(() => ({
    titleEn: course?.titleEn ?? "",
    titleAr: course?.titleAr ?? "",
    slug: course?.slug ?? "",
    shortDescriptionEn: course?.shortDescriptionEn ?? "",
    shortDescriptionAr: course?.shortDescriptionAr ?? "",
    descriptionEn: course?.descriptionEn ?? "",
    descriptionAr: course?.descriptionAr ?? "",
    thumbnailUrl: course?.thumbnailUrl ?? "",
    promoVideoUrl: course?.promoVideoUrl ?? "",
    learnEn: (course?.learnEn ?? []).join("\n"),
    learnAr: (course?.learnAr ?? []).join("\n"),
    requirementsEn: (course?.requirementsEn ?? []).join("\n"),
    requirementsAr: (course?.requirementsAr ?? []).join("\n"),
    audienceEn: (course?.audienceEn ?? []).join("\n"),
    audienceAr: (course?.audienceAr ?? []).join("\n"),
    careerPathsEn: (course?.careerPathsEn ?? []).join("\n"),
    careerPathsAr: (course?.careerPathsAr ?? []).join("\n"),
    feedbackVideos: (course?.feedbackVideos ?? []).join("\n"),
    level:course?.level ?? "beginner",
    language: course?.language ?? "ar",
    seoTitleEn: course?.seoTitleEn ?? "",
    seoTitleAr: course?.seoTitleAr ?? "",
    seoDescriptionEn: course?.seoDescriptionEn ?? "",
    seoDescriptionAr: course?.seoDescriptionAr ?? "",
  }));
  const [instructor, setInstructor] = React.useState<recorded.RecordedInstructor>({ ...EMPTY_INSTRUCTOR, ...course?.instructor });
  const [faqs, setFaqs] = React.useState<recorded.RecordedFaq[]>(() =>
    (course?.faqs ?? []).map(({ questionEn, questionAr, answerEn, answerAr }) => ({ questionEn, questionAr, answerEn, answerAr })),
  );
  const [pricing, setPricing] = React.useState(() => ({
    egp: toText(course?.pricing?.egp), sar: toText(course?.pricing?.sar), usd: toText(course?.pricing?.usd),
  }));

  const bind = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
  });
  const person = (key: keyof recorded.RecordedInstructor) => ({
    value: instructor[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setInstructor((i) => ({ ...i, [key]: e.target.value })),
  });
  const faq = (index: number, key: keyof recorded.RecordedFaq) => ({
    value: faqs[index][key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFaqs((all) => all.map((f, i) => (i === index ? { ...f, [key]: e.target.value } : f))),
  });

  function save(event: React.FormEvent) {
    event.preventDefault();
    const { slug, ...fields } = form;
    const body = {
      ...fields,
      // Empty on a new course: the API makes it from the English title.
      ...(slug.trim() ? { slug: slug.trim() } : {}),
      learnEn: list(form.learnEn),
      learnAr: list(form.learnAr),
      requirementsEn: list(form.requirementsEn),
      requirementsAr: list(form.requirementsAr),
      audienceEn: list(form.audienceEn),
      audienceAr: list(form.audienceAr),
      careerPathsEn: list(form.careerPathsEn),
      careerPathsAr: list(form.careerPathsAr),
      feedbackVideos: list(form.feedbackVideos),
      instructor,
      faqs,
      pricing: { egp: toPrice(pricing.egp), sar: toPrice(pricing.sar), usd: toPrice(pricing.usd) },
    };
    if (course) {
      void run(() => recorded.adminUpdateCourse(course._id, body), "Saved");
      return;
    }
    void run(() => recorded.adminCreateCourse(body), "Course created as a draft").then((created) => {
      if (created) router.push(`/admin/recorded-courses/${created._id}`);
    });
  }

  const prices = (
    <Panel title="Prices">
      <p className="text-sm text-muted-foreground">A visitor sees one currency: EGP in Egypt, SAR in Saudi Arabia, USD everywhere else. All three are needed to publish.</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {(["egp", "sar", "usd"] as const).map((c) => (
          <fieldset key={c} className="space-y-2 rounded-xl border border-border/70 p-3">
            <legend className="px-1 text-sm font-semibold uppercase">{c}</legend>
            <Field label="Price">
              <Input type="number" min={0} step="0.01" dir="ltr" value={pricing[c].price} onChange={(e) => setPricing((p) => ({ ...p, [c]: { ...p[c], price: e.target.value } }))} />
            </Field>
            <Field label="Sale price (optional)">
              <Input type="number" min={0} step="0.01" dir="ltr" value={pricing[c].salePrice} onChange={(e) => setPricing((p) => ({ ...p, [c]: { ...p[c], salePrice: e.target.value } }))} />
            </Field>
          </fieldset>
        ))}
      </div>
    </Panel>
  );

  return (
    <form onSubmit={save} className="space-y-5">
      {course && prices}

      <Panel title="Course">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title (English)"><Input {...bind("titleEn")} required minLength={2} /></Field>
          <Field label="Title (Arabic)"><Input {...bind("titleAr")} dir="rtl" /></Field>
          <Field label="Slug" hint={course ? undefined : "Part of the address. Left empty, it is made from the English title."}>
            <Input {...bind("slug")} dir="ltr" required={!!course} pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="cphq-self-paced" />
          </Field>
          <Field label="Promo video (YouTube link, optional)"><Input {...bind("promoVideoUrl")} dir="ltr" /></Field>
          <Field label="Level">
            <NativeSelect {...bind("level")}>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </NativeSelect>
          </Field>
          <Field label="Language">
            <NativeSelect {...bind("language")}>
              <option value="ar">Arabic</option>
              <option value="en">English</option>
              <option value="both">Arabic and English</option>
            </NativeSelect>
          </Field>
          <Field label="Short description (English)"><Textarea {...bind("shortDescriptionEn")} maxLength={600} rows={3} /></Field>
          <Field label="Short description (Arabic)"><Textarea {...bind("shortDescriptionAr")} maxLength={600} rows={3} dir="rtl" /></Field>
          <Field label="Full description (English)"><Textarea {...bind("descriptionEn")} rows={6} /></Field>
          <Field label="Full description (Arabic)"><Textarea {...bind("descriptionAr")} rows={6} dir="rtl" /></Field>
          <Field label="What you will learn (English)" hint="One point per line."><Textarea {...bind("learnEn")} rows={5} /></Field>
          <Field label="What you will learn (Arabic)" hint="One point per line."><Textarea {...bind("learnAr")} rows={5} dir="rtl" /></Field>
          <Field label="Requirements (English)" hint="One per line."><Textarea {...bind("requirementsEn")} rows={3} /></Field>
          <Field label="Requirements (Arabic)" hint="One per line."><Textarea {...bind("requirementsAr")} rows={3} dir="rtl" /></Field>
          <Field label="Who can attend (English)" hint="One group per line."><Textarea {...bind("audienceEn")} rows={4} /></Field>
          <Field label="Who can attend (Arabic)" hint="One group per line."><Textarea {...bind("audienceAr")} rows={4} dir="rtl" /></Field>
          <Field label="Career paths (English)" hint="One job title per line."><Textarea {...bind("careerPathsEn")} rows={4} /></Field>
          <Field label="Career paths (Arabic)" hint="One job title per line."><Textarea {...bind("careerPathsAr")} rows={4} dir="rtl" /></Field>
          <Field label="Trainee feedback videos" hint="One YouTube link per line. Real trainees who agreed to appear only.">
            <Textarea {...bind("feedbackVideos")} rows={3} dir="ltr" />
          </Field>
        </div>
        <div>
          <p className="mb-1.5 text-sm font-medium">Thumbnail</p>
          <ImageUpload value={form.thumbnailUrl} onChange={(url) => setForm((f) => ({ ...f, thumbnailUrl: url }))} className="max-w-sm" />
        </div>
      </Panel>

      {!course && prices}

      <Panel title="Instructor">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name (English)"><Input {...person("nameEn")} /></Field>
          <Field label="Name (Arabic)"><Input {...person("nameAr")} dir="rtl" /></Field>
          <Field label="Job title (English)"><Input {...person("titleEn")} /></Field>
          <Field label="Job title (Arabic)"><Input {...person("titleAr")} dir="rtl" /></Field>
          <Field label="Bio (English)"><Textarea {...person("bioEn")} rows={3} /></Field>
          <Field label="Bio (Arabic)"><Textarea {...person("bioAr")} rows={3} dir="rtl" /></Field>
        </div>
        <div>
          <p className="mb-1.5 text-sm font-medium">Photo</p>
          <ImageUpload value={instructor.image} onChange={(url) => setInstructor((i) => ({ ...i, image: url }))} className="max-w-48" hint="Square works best" />
        </div>
      </Panel>

      <Panel
        title="FAQ"
        actions={
          <Button type="button" variant="outline" size="sm" onClick={() => setFaqs((f) => [...f, { questionEn: "", questionAr: "", answerEn: "", answerAr: "" }])}>
            <Plus className="size-4" /> Add question
          </Button>
        }
      >
        {faqs.map((_, i) => (
          <div key={i} className="grid gap-3 rounded-xl border border-border/70 p-3 sm:grid-cols-2">
            <Field label="Question (English)"><Input {...faq(i, "questionEn")} /></Field>
            <Field label="Question (Arabic)"><Input {...faq(i, "questionAr")} dir="rtl" /></Field>
            <Field label="Answer (English)"><Textarea {...faq(i, "answerEn")} rows={2} /></Field>
            <Field label="Answer (Arabic)"><Textarea {...faq(i, "answerAr")} rows={2} dir="rtl" /></Field>
            <Button type="button" variant="ghost" size="sm" className="justify-self-start text-destructive" onClick={() => setFaqs((all) => all.filter((_f, x) => x !== i))}>
              <Trash2 className="size-4" /> Remove
            </Button>
          </div>
        ))}
      </Panel>

      <Panel title="Search engines">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="SEO title (English)"><Input {...bind("seoTitleEn")} /></Field>
          <Field label="SEO title (Arabic)"><Input {...bind("seoTitleAr")} dir="rtl" /></Field>
          <Field label="SEO description (English)"><Textarea {...bind("seoDescriptionEn")} rows={2} /></Field>
          <Field label="SEO description (Arabic)"><Textarea {...bind("seoDescriptionAr")} rows={2} dir="rtl" /></Field>
        </div>
      </Panel>

      <div className="sticky bottom-0 z-10 border-t border-border/70 bg-background/95 py-3 backdrop-blur">
        <Button type="submit" disabled={busy}>
          {busy && <Loader2 className="size-4 animate-spin" />} {course ? "Save details and prices" : "Create draft course"}
        </Button>
      </div>
    </form>
  );
}
