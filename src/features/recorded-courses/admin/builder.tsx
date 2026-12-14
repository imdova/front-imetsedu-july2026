"use client";

import * as React from "react";
import {
  CalendarDays, CircleCheck, CircleHelp, ExternalLink, Eye, FileQuestion, Film, History, Home, Image as ImageIcon,
  Layers, Loader2, MoreHorizontal, Pencil, PlayCircle, Tag, TriangleAlert, Users, type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SmartImage } from "@/components/shared/smart-image";
import { ContentBuilder } from "./content-builder";
import { COURSE_TABS, type CourseTab } from "./course-tabs";
import { OverviewTab, type OverviewData } from "./overview-tab";
import { QuizEditor } from "./quiz-editor";
import { Access } from "./sales-panel";
import { day, useAction } from "./shared";
import { Banner, CARD, count } from "./ui";
import { VideosTab } from "./videos-tab";

const TAB_LABELS: Record<CourseTab, [LucideIcon, string]> = {
  overview: [Home, "Overview"],
  curriculum: [Layers, "Curriculum"],
  quizzes: [CircleHelp, "Quizzes"],
  videos: [Film, "Videos"],
  students: [Users, "Students"],
};

function Meta({ icon: Icon, label, value, hint }: { icon: LucideIcon; label: string; value: string; hint?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10"><Icon className="size-4" /></span>
      <div>
        <p className="text-xs text-white/70">{label}</p>
        <p className="text-sm font-bold leading-tight">{value}</p>
        {hint && <p className="text-xs text-white/70">{hint}</p>}
      </div>
    </div>
  );
}

export function CourseBuilder({ course, initialTab, ...data }: OverviewData & { course: recorded.AdminCourse; initialTab: CourseTab }) {
  const { busy, run } = useAction();
  const [tab, setTab] = React.useState<CourseTab>(initialTab);
  const [lesson, setLesson] = React.useState<string | null>(null);
  const [lessonDirty, setLessonDirty] = React.useState(false);
  const [unpublishing, setUnpublishing] = React.useState(false);
  const published = course.status === "published";
  const lessons = course.modules.flatMap((m) => m.lessons);
  const quizzes = lessons.filter((l) => l.type === "quiz").length;
  const price = (c: "egp" | "sar" | "usd") => {
    const p = course.pricing?.[c];
    return p?.price ? `${(p.salePrice || p.price).toLocaleString("en-US")} ${c.toUpperCase()}` : "";
  };

  /** The tab is kept in the address so a reload stays where you were. */
  const go = (next: CourseTab) => {
    setTab(next);
    window.history.replaceState(null, "", `?tab=${next}`);
  };
  const publish = (value: boolean) =>
    run(() => recorded.adminSetPublished(course._id, value), value ? "Published" : "Unpublished");

  const chip = "inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold";

  return (
    <div className="space-y-4">
      <Banner>
        <div className="flex flex-col gap-5 md:flex-row">
          {/* The empty placeholder would fill a phone screen, so it shows on wider ones only. */}
          <div className={`relative aspect-video w-full shrink-0 place-items-center overflow-hidden rounded-xl bg-white/10 md:grid md:aspect-[16/11] md:w-56 md:self-start ${course.thumbnailUrl ? "grid" : "hidden"}`}>
            {course.thumbnailUrl
              ? <SmartImage src={course.thumbnailUrl} alt="" fill sizes="224px" className="object-cover" />
              : <ImageIcon className="size-8 text-white/50" />}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <span className={`${chip} ${published ? "border-emerald-300/50 bg-emerald-400/20" : "border-amber-300/50 bg-amber-400/20"}`}>
                {published ? <CircleCheck className="size-3.5" /> : <Pencil className="size-3.5" />}
                {published ? "Published" : "Draft"}
              </span>
              <div className="flex gap-2">
                {!published && (
                  <Button type="button" size="sm" className="bg-white text-[#0b1f5e] hover:bg-white/90" disabled={busy || course.publishProblems.length > 0} onClick={() => void publish(true)}>
                    {busy && <Loader2 className="size-4 animate-spin" />} Publish
                  </Button>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button type="button" variant="outline" size="icon" aria-label="Course actions" className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem asChild><Link href={`/admin/recorded-courses/${course._id}/edit`}><Pencil className="size-4" /> Edit course</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href={`/recorded-courses/learn/${course.slug}`} prefetch={false}><Eye className="size-4" /> Preview lessons</Link></DropdownMenuItem>
                    {published && (
                      <>
                        <DropdownMenuItem asChild><Link href={`/recorded-courses/${course.slug}`} prefetch={false}><ExternalLink className="size-4" /> Public page</Link></DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onSelect={() => setUnpublishing(true)}><TriangleAlert className="size-4" /> Unpublish</DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <h1 className="mt-2 font-heading text-2xl font-bold leading-tight text-balance">{course.titleEn}</h1>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className={chip}><PlayCircle className="size-3.5" /> Recorded</span>
              <span className={`${chip} capitalize`}>{course.level}</span>
              <span className={chip}>{{ ar: "Arabic", en: "English", both: "Arabic and English" }[course.language]}</span>
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
              <li className="inline-flex items-center gap-1.5"><Layers className="size-4" /> {count(course.modules.length, "module")}</li>
              <li className="inline-flex items-center gap-1.5"><PlayCircle className="size-4" /> {count(lessons.length - quizzes, "lesson")}</li>
              <li className="inline-flex items-center gap-1.5"><FileQuestion className="size-4" /> {count(quizzes, "quiz", "quizzes")}</li>
              {data.stats && <li className="inline-flex items-center gap-1.5"><Users className="size-4" /> {count(data.stats.students, "student")}</li>}
            </ul>

            <div className="mt-4 grid gap-3 border-t border-white/20 pt-3 sm:grid-cols-2 xl:grid-cols-4">
              <Meta icon={CalendarDays} label="First published" value={course.publishedAt ? day(course.publishedAt) : "Not yet"} />
              <Meta icon={Tag} label="Price" value={price("usd") || "Not set"} hint={[price("egp"), price("sar")].filter(Boolean).join(" · ")} />
              <Meta icon={History} label="Last update" value={day(course.updatedAt)} />
              <Meta
                icon={course.publishProblems.length ? TriangleAlert : CircleCheck}
                label="Readiness"
                value={course.publishProblems.length ? `${course.publishProblems.length} to fix` : "Ready"}
              />
            </div>
          </div>
        </div>
      </Banner>

      {course.publishProblems.length > 0 && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-50 p-4 text-sm dark:bg-amber-950/30">
          <p className="font-semibold">{published ? "This public course needs attention:" : "Before you can publish:"}</p>
          <ul className="mt-1 list-disc ps-5">
            {course.publishProblems.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </div>
      )}

      <Tabs value={tab} onValueChange={(v) => go(v as CourseTab)} className="gap-4">
        <div className={`${CARD} overflow-x-auto px-2 py-1.5`}>
          <TabsList variant="line" className="justify-start group-data-horizontal/tabs:h-10">
            {COURSE_TABS.map((t) => {
              const [Icon, label] = TAB_LABELS[t];
              return (
                <TabsTrigger key={t} value={t} className="flex-none px-4 after:bg-primary data-active:text-primary">
                  <Icon className="size-4" /> {label}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>

        <TabsContent value="overview"><OverviewTab course={course} {...data} onTab={go} /></TabsContent>
        {/* Kept mounted so an unsaved lesson survives a look at another tab. */}
        <TabsContent value="curriculum" forceMount className="data-[state=inactive]:hidden">
          <ContentBuilder course={course} selected={lesson} onSelect={setLesson} dirty={lessonDirty} onDirty={setLessonDirty} />
        </TabsContent>
        <TabsContent value="quizzes"><QuizEditor course={course} /></TabsContent>
        <TabsContent value="videos">
          <VideosTab
            course={course}
            onOpenLesson={(id) => {
              // Another lesson with unsaved edits stays open instead of being replaced.
              if (lessonDirty && id !== lesson) toast.info("Save or close the open lesson first");
              else setLesson(id);
              go("curriculum");
            }}
          />
        </TabsContent>
        <TabsContent value="students"><Access fixedCourseId={course._id} /></TabsContent>
      </Tabs>

      <ConfirmModal
        isOpen={unpublishing}
        onClose={() => setUnpublishing(false)}
        title="Unpublish this course?"
        description="Its page leaves the site until you publish it again. Publishing again needs every lesson to have its video."
        confirmText="Unpublish"
        loading={busy}
        onConfirm={async () => {
          await publish(false);
          setUnpublishing(false);
        }}
      />
    </div>
  );
}
