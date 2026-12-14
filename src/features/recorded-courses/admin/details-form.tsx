"use client";

import * as React from "react";
import {
  ArrowLeft, Briefcase, CircleCheck, CircleHelp, Eye, FileText, GraduationCap, ImageIcon, ListChecks, Loader2, Plus,
  RotateCcw, Search, Trash2, UserRound, Users, Video,
} from "lucide-react";
import { toast } from "sonner";

import { Link, useRouter } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { cn } from "@/lib/utils";
import { useMounted } from "@/hooks/use-mounted";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { ImageUpload } from "@/components/shared/image-upload";
import { Field, NativeSelect, useAction } from "./shared";
import { Banner, CARD, ItemList, LabelWithCount, SectionCard } from "./ui";

type Price = { price: string; salePrice: string };
const toText = (p?: recorded.AdminPrice): Price => ({ price: p?.price ? String(p.price) : "", salePrice: p?.salePrice ? String(p.salePrice) : "" });
const toPrice = (p: Price): recorded.AdminPrice => ({ price: Number(p.price) || 0, salePrice: p.salePrice ? Number(p.salePrice) : null });
const clean = (items: string[]) => items.map((l) => l.trim()).filter(Boolean);

const EMPTY_INSTRUCTOR: recorded.RecordedInstructor = { nameEn: "", nameAr: "", titleEn: "", titleAr: "", bioEn: "", bioAr: "", image: "" };
const LISTS = [
  "learnEn", "learnAr", "requirementsEn", "requirementsAr", "audienceEn", "audienceAr", "careerPathsEn", "careerPathsAr",
  "feedbackVideos",
] as const;
type ListKey = (typeof LISTS)[number];
type Lang = "En" | "Ar";

function valuesOf(course?: recorded.AdminCourse) {
  return {
    titleEn: course?.titleEn ?? "",
    titleAr: course?.titleAr ?? "",
    slug: course?.slug ?? "",
    shortDescriptionEn: course?.shortDescriptionEn ?? "",
    shortDescriptionAr: course?.shortDescriptionAr ?? "",
    descriptionEn: course?.descriptionEn ?? "",
    descriptionAr: course?.descriptionAr ?? "",
    thumbnailUrl: course?.thumbnailUrl ?? "",
    promoVideoUrl: course?.promoVideoUrl ?? "",
    level: course?.level ?? ("beginner" as recorded.AdminCourseFields["level"]),
    language: course?.language ?? ("ar" as recorded.AdminCourseFields["language"]),
    seoTitleEn: course?.seoTitleEn ?? "",
    seoTitleAr: course?.seoTitleAr ?? "",
    seoDescriptionEn: course?.seoDescriptionEn ?? "",
    seoDescriptionAr: course?.seoDescriptionAr ?? "",
    ...(Object.fromEntries(LISTS.map((k) => [k, course?.[k] ?? []])) as Record<ListKey, string[]>),
    instructor: { ...EMPTY_INSTRUCTOR, ...course?.instructor },
    faqs: (course?.faqs ?? []).map(({ questionEn, questionAr, answerEn, answerAr }) => ({ questionEn, questionAr, answerEn, answerAr })),
    pricing: { egp: toText(course?.pricing?.egp), sar: toText(course?.pricing?.sar), usd: toText(course?.pricing?.usd) },
  };
}
type Values = ReturnType<typeof valuesOf>;

/** Unsaved work kept in this browser, ignored once the course changed on the server. */
function readDraft(key: string, base: string): Values | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null") as { base: string; values: Values } | null;
    return saved && saved.base === base ? saved.values : null;
  } catch {
    return null;
  }
}

/** Without a course it creates one; with a course it saves the changes. */
export function DetailsForm({ course }: { course?: recorded.AdminCourse }) {
  // The draft lives in the browser, so the form is built there, not on the server.
  const mounted = useMounted();
  if (!mounted) return <Skeleton className="h-[70svh] w-full rounded-2xl" />;
  return <CourseForm key={course?.updatedAt ?? "new"} course={course} />;
}

function CourseForm({ course }: { course?: recorded.AdminCourse }) {
  const router = useRouter();
  const { busy, run } = useAction();
  const draftKey = `imets-recorded-form:${course?._id ?? "new"}`;
  const base = course?.updatedAt ?? "";
  const [saved] = React.useState(() => valuesOf(course));
  const [form, setForm] = React.useState<Values>(() => ({ ...saved, ...readDraft(draftKey, base) }));
  const [lang, setLang] = React.useState<Lang>("En");
  const dirty = JSON.stringify(form) !== JSON.stringify(saved);
  const rtl = lang === "Ar" ? "rtl" : "ltr";

  React.useEffect(() => {
    try {
      if (dirty) localStorage.setItem(draftKey, JSON.stringify({ base, values: form }));
      else localStorage.removeItem(draftKey);
    } catch {
      // Private mode or a full store: the form still works, only without the draft.
    }
  }, [form, dirty, draftKey, base]);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => setForm((f) => ({ ...f, [key]: value }));
  const bind = (key: "slug" | "promoVideoUrl" | "level" | "language" | `${"title" | "shortDescription" | "description" | "seoTitle" | "seoDescription"}${Lang}`) => ({
    value: form[key] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      set(key, e.target.value as never),
  });
  const person = (key: keyof recorded.RecordedInstructor) => ({
    value: form.instructor[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, instructor: { ...f.instructor, [key]: e.target.value } })),
  });
  const faq = (index: number, key: keyof recorded.RecordedFaq) => ({
    value: form.faqs[index][key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, faqs: f.faqs.map((q, i) => (i === index ? { ...q, [key]: e.target.value } : q)) })),
  });
  const list = (key: ListKey, placeholder: string, dir: "rtl" | "ltr" = rtl) => (
    // Keyed by the list: text typed but not added must not move to the other language.
    <ItemList key={key} dir={dir} items={form[key]} onChange={(items) => set(key, items)} placeholder={placeholder} />
  );

  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (form.titleEn.trim().length < 2) {
      setLang("En");
      toast.error("Add the English title first");
      return;
    }
    const { slug, pricing, ...fields } = form;
    const body = {
      ...fields,
      // Empty on a new course: the API makes it from the English title.
      ...(slug.trim() ? { slug: slug.trim() } : {}),
      ...(Object.fromEntries(LISTS.map((k) => [k, clean(form[k])])) as Record<ListKey, string[]>),
      pricing: { egp: toPrice(pricing.egp), sar: toPrice(pricing.sar), usd: toPrice(pricing.usd) },
    };
    if (course) {
      if (await run(() => recorded.adminUpdateCourse(course._id, body), "Saved")) localStorage.removeItem(draftKey);
      return;
    }
    const created = await run(() => recorded.adminCreateCourse(body), "Course created as a draft");
    if (created) {
      localStorage.removeItem(draftKey);
      router.push(`/admin/recorded-courses/${created._id}?tab=curriculum`);
    }
  }

  const missingArabic = !form.titleAr.trim() || !form.shortDescriptionAr.trim();
  const submit = (
    <Button type="submit" size="lg" disabled={busy}>
      {busy ? <Loader2 className="size-4 animate-spin" /> : <CircleCheck className="size-4" />}
      {course ? "Save changes" : "Create draft course"}
    </Button>
  );

  return (
    <form onSubmit={save} className="space-y-4">
      <Banner>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-heading text-2xl font-bold sm:text-3xl">{course ? "Edit Course" : "Create New Course"}</h1>
            <p className="mt-1 text-sm text-white/80">
              {course ? course.titleEn : "Fill in the details below. It is saved as a draft until you publish."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {dirty && (
              <>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  <CircleCheck className="size-4" /> Unsaved changes kept in this browser
                </span>
                <Button type="button" variant="outline" size="sm" className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white" onClick={() => setForm(saved)}>
                  <RotateCcw className="size-4" /> Reset
                </Button>
              </>
            )}
          </div>
        </div>
      </Banner>

      <div className={cn(CARD, "flex flex-wrap items-center gap-3 px-4 py-3")}>
        <span className="text-sm font-semibold">Writing in</span>
        <div className="inline-flex rounded-lg bg-muted p-1">
          {(["En", "Ar"] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className={cn("inline-flex items-center gap-1.5 rounded-md px-4 py-1 text-sm font-medium", lang === l ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground")}
            >
              {l === "En" ? "English" : "العربية"}
              {l === "Ar" && missingArabic && <span className="size-2 rounded-full bg-amber-500" title="Arabic title or subheadline is empty" />}
            </button>
          ))}
        </div>
        <span className="text-xs text-muted-foreground">Titles, texts, lists, instructor and FAQs switch language together.</span>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <SectionCard icon={FileText} title="Course Information" description="Start with the basic details of your course. You can edit them later.">
          <Field label={<LabelWithCount label="Course title" value={form[`title${lang}`]} max={200} required={lang === "En"} />}>
            <Input {...bind(`title${lang}`)} dir={rtl} maxLength={200} className="h-10" />
          </Field>
          <Field
            label={<LabelWithCount label="Subheadline" value={form[`shortDescription${lang}`]} max={600} />}
            hint="One or two lines shown under the title on the course page."
          >
            <Textarea {...bind(`shortDescription${lang}`)} dir={rtl} maxLength={600} rows={2} />
          </Field>
          <Field label="Page address (slug)" hint={course ? "Changing it changes the public link." : "Left empty, it is made from the English title."}>
            <Input {...bind("slug")} dir="ltr" required={!!course} pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="cphq-self-paced" />
          </Field>

          <div className="space-y-2">
            <p className="text-sm font-medium">Prices</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {(["egp", "sar", "usd"] as const).map((c) => (
                <fieldset key={c} className="space-y-2 rounded-xl border border-border/70 bg-muted/30 p-3">
                  <legend className="px-1 text-sm font-bold uppercase text-primary">{c}</legend>
                  {(["price", "salePrice"] as const).map((k) => (
                    <Field key={k} label={k === "price" ? "Price" : "Sale price (optional)"}>
                      <Input
                        type="number" min={0} step="0.01" dir="ltr" className="bg-background"
                        value={form.pricing[c][k]}
                        onChange={(e) => setForm((f) => ({ ...f, pricing: { ...f.pricing, [c]: { ...f.pricing[c], [k]: e.target.value } } }))}
                      />
                    </Field>
                  ))}
                </fieldset>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">A visitor sees one currency: EGP in Egypt, SAR in Saudi Arabia, USD elsewhere. All three are needed to publish.</p>
          </div>

          <Field label="Course overview">
            <Textarea {...bind(`description${lang}`)} dir={rtl} rows={9} />
          </Field>
        </SectionCard>

        <div className={cn(CARD, "space-y-4 p-5")}>
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold"><ImageIcon className="size-4 text-primary" /> Course image</p>
            <ImageUpload value={form.thumbnailUrl} onChange={(url) => set("thumbnailUrl", url)} />
          </div>
          <Field label="Preview video" hint="Paste a YouTube link.">
            <Input {...bind("promoVideoUrl")} dir="ltr" placeholder="YouTube link" />
          </Field>
          <Field label="Course level">
            <NativeSelect {...bind("level")}>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </NativeSelect>
          </Field>
          <Field label="Course language">
            <NativeSelect {...bind("language")}>
              <option value="ar">Arabic</option>
              <option value="en">English</option>
              <option value="both">Arabic and English</option>
            </NativeSelect>
          </Field>
        </div>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <SectionCard icon={Users} title="Who can attend this course?" description="List who this course is designed for.">
          {list(`audience${lang}`, "Type a group and press Enter")}
        </SectionCard>
        <SectionCard icon={GraduationCap} title="What will you learn?" description="The key outcomes learners walk away with.">
          {list(`learn${lang}`, "Type an outcome and press Enter")}
        </SectionCard>
        <SectionCard icon={ListChecks} title="Requirements" description="What a learner needs before starting.">
          {list(`requirements${lang}`, "Type a requirement and press Enter")}
        </SectionCard>
        <SectionCard icon={Briefcase} title="Career paths" description="Jobs this course helps a learner move toward.">
          {list(`careerPaths${lang}`, "Type a job title and press Enter")}
        </SectionCard>
      </div>

      <SectionCard icon={UserRound} title="Instructor" description="Shown on the course page once a name is filled in.">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_200px]">
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name"><Input {...person(`name${lang}`)} dir={rtl} /></Field>
              <Field label="Job title"><Input {...person(`title${lang}`)} dir={rtl} /></Field>
            </div>
            <Field label="Bio"><Textarea {...person(`bio${lang}`)} dir={rtl} rows={3} /></Field>
          </div>
          <div>
            <p className="mb-1.5 text-sm font-medium">Photo</p>
            <ImageUpload
              value={form.instructor.image}
              onChange={(url) => setForm((f) => ({ ...f, instructor: { ...f.instructor, image: url } }))}
              hint="Square works best"
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard icon={Video} title="Trainee feedback videos" description="YouTube links. Real trainees who agreed to appear only.">
        {list("feedbackVideos", "Paste a YouTube link and press Enter", "ltr")}
      </SectionCard>

      <SectionCard
        icon={CircleHelp}
        title="Frequently Asked Questions (FAQs)"
        description="Answer the questions prospective students ask most."
        actions={
          <Button type="button" variant="outline" size="sm" onClick={() => set("faqs", [...form.faqs, { questionEn: "", questionAr: "", answerEn: "", answerAr: "" }])}>
            <Plus className="size-4" /> Add FAQ
          </Button>
        }
      >
        {form.faqs.map((_, i) => (
          <div key={i} className="flex gap-2 rounded-xl border border-border/70 p-3">
            <div className="flex-1 space-y-2">
              <Input {...faq(i, `question${lang}`)} dir={rtl} placeholder="Question" aria-label={`Question ${i + 1}`} className="font-medium" />
              <Textarea {...faq(i, `answer${lang}`)} dir={rtl} rows={2} placeholder="Answer" aria-label={`Answer ${i + 1}`} />
            </div>
            <Button type="button" variant="ghost" size="icon" aria-label={`Remove question ${i + 1}`} onClick={() => set("faqs", form.faqs.filter((_f, x) => x !== i))}>
              <Trash2 className="size-4 text-destructive" />
            </Button>
          </div>
        ))}
      </SectionCard>

      <SectionCard icon={Search} title="Search engines" description="Left empty, the title and subheadline are used.">
        <Field label="SEO title"><Input {...bind(`seoTitle${lang}`)} dir={rtl} /></Field>
        <Field label="SEO description"><Textarea {...bind(`seoDescription${lang}`)} dir={rtl} rows={2} /></Field>
      </SectionCard>

      <div className={cn(CARD, "sticky bottom-3 z-10 flex flex-wrap items-center justify-between gap-3 p-3")}>
        <Button asChild type="button" variant="outline">
          <Link href={course ? `/admin/recorded-courses/${course._id}` : "/admin/recorded-courses"}>
            <ArrowLeft className="size-4 rtl:rotate-180" /> Back
          </Link>
        </Button>
        <div className="flex flex-wrap gap-2">
          {course?.status === "published" && (
            <Button asChild type="button" variant="outline" size="lg">
              <Link href={`/recorded-courses/${course.slug}`} prefetch={false}><Eye className="size-4" /> Preview page</Link>
            </Button>
          )}
          {submit}
        </div>
      </div>
    </form>
  );
}
