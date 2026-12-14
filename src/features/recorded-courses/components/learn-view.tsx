"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { ChevronLeft, ChevronRight, FileDown, Loader2, Lock } from "lucide-react";

import { Link, useRouter } from "@/i18n/navigation";
import { useAuth } from "@/store";
import { useMounted } from "@/hooks/use-mounted";
import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { coursePath, field, learnPath, tr } from "../lib/text";
import { CurriculumList } from "./curriculum";
import { EnrollCard } from "./enroll-card";
import { LessonPlayer } from "./video-player";
import { QuizRunner } from "./quiz-runner";
import { SignupForm } from "./signup-form";
import { PhonePrompt } from "./phone-prompt";

const FINAL_EXAM = "final-exam";

export function LearnView({ slug, lessonId }: { slug: string; lessonId?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const mounted = useMounted();
  const { user } = useAuth();
  const userId = mounted ? user?.id : undefined;

  const [state, setState] = React.useState<{ data: recorded.LearnerCourse; userId?: string } | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const reload = React.useCallback(() => {
    void recorded.getLearnerCourse(slug).then((r) => {
      if (r.ok) setState({ data: r.data, userId });
      else setError(r.error);
    });
  }, [slug, userId]);
  React.useEffect(() => { if (mounted) reload(); }, [mounted, reload]);

  // Data loaded for someone else (before sign-up) must not decide what opens.
  const me = state && state.userId === userId ? state.data : null;

  const lessons = React.useMemo(() => me?.curriculum.modules.flatMap((m) => m.lessons) ?? [], [me]);
  const order = React.useMemo(
    () => [...lessons.map((l) => l._id), ...(me?.curriculum.finalExam ? [FINAL_EXAM] : [])],
    [lessons, me],
  );

  // No lesson in the address: go to where they left off.
  const target = me ? (order.includes(me.resumeLessonId ?? "") ? me.resumeLessonId! : order[0]) : undefined;
  React.useEffect(() => {
    if (!lessonId && target) router.replace(learnPath(slug, target));
  }, [lessonId, target, slug, router]);

  // Someone who already had an account still counts as a signup for this course.
  const joined = React.useRef(false);
  const [needsPhone, setNeedsPhone] = React.useState(false);
  React.useEffect(() => {
    if (!me || !userId || me.isStaff || joined.current) return;
    joined.current = true;
    void recorded.join(slug).then((r) => { if (r.ok) setNeedsPhone(r.data.needsPhone); });
  }, [me, userId, slug]);

  if (error) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <p className="text-muted-foreground">{error}</p>
        <Button asChild className="mt-4"><Link href="/recorded-courses">{tr(locale, "All recorded courses", "كل الدورات المسجلة")}</Link></Button>
      </div>
    );
  }
  if (!me || !lessonId) {
    return <div className="grid min-h-[50vh] place-items-center"><Loader2 className="size-7 animate-spin text-muted-foreground" /></div>;
  }

  const title = field(me.course, "title", locale);
  const index = order.indexOf(lessonId);
  const lesson = lessons.find((l) => l._id === lessonId);
  const exam = lessonId === FINAL_EXAM ? me.curriculum.finalExam : null;
  const unlocked = me.enrolled || me.isStaff;
  // Mirrors the server's rule; the server is what actually enforces it.
  const open = exam
    ? unlocked
    : !!lesson && (unlocked || (lesson.isFree && (!!userId || lesson._id === me.curriculum.firstFreeLessonId)));
  const needsSignup = !open && !!lesson?.isFree && !userId;
  const previous = index > 0 ? order[index - 1] : null;
  const next = index >= 0 && index < order.length - 1 ? order[index + 1] : null;
  const heading = exam ? field(exam, "title", locale) : lesson ? field(lesson, "title", locale) : "";

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href={coursePath(slug)} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-primary">
          <ChevronLeft className="size-4 rtl:rotate-180" /> {title}
        </Link>
        {userId && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="h-2 w-32 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={me.progressPercent} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full bg-emerald-600" style={{ width: `${me.progressPercent}%` }} />
            </div>
            {me.progressPercent}%
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-4">
          {needsPhone && userId && <PhonePrompt courseSlug={slug} onClose={() => setNeedsPhone(false)} />}
          <div className="overflow-hidden rounded-2xl border border-border/70 bg-card">
            {!lesson && !exam ? (
              <p className="p-8 text-center text-muted-foreground">{tr(locale, "Lesson not found.", "الدرس غير موجود.")}</p>
            ) : open ? (
              exam
                ? <QuizRunner key={exam._id} quizId={exam._id} onPassed={reload} />
                : <LessonContent key={lesson!._id} lessonId={lesson!._id} title={heading} me={me} track={!!userId && !me.isStaff} onDone={reload} />
            ) : needsSignup ? (
              <div className="mx-auto max-w-sm p-6 text-center">
                <h2 className="font-heading text-xl font-bold">{tr(locale, "Keep watching for free", "تابع المشاهدة مجانًا")}</h2>
                <p className="mt-1 mb-5 text-sm text-muted-foreground">
                  {tr(locale, "Create your free account to open this lesson.", "أنشئ حسابك المجاني لفتح هذا الدرس.")}
                </p>
                <SignupForm courseSlug={slug} returnTo={learnPath(slug, lessonId)} />
              </div>
            ) : (
              <div className="mx-auto max-w-sm p-6 text-center">
                <Lock className="mx-auto size-8 text-muted-foreground" />
                <h2 className="mt-3 font-heading text-xl font-bold">
                  {exam ? tr(locale, "The final exam is for enrolled students", "الاختبار النهائي للمشتركين") : tr(locale, "This lesson is for enrolled students", "هذا الدرس للمشتركين")}
                </h2>
                <p className="mt-1 mb-5 text-sm text-muted-foreground">
                  {tr(locale, "Enroll to open every lesson, the quizzes and your certificate.", "اشترك لفتح كل الدروس والاختبارات والحصول على الشهادة.")}
                </p>
                <div className="text-start"><EnrollCard slug={slug} title={title} enrolled={me.enrolled} /></div>
              </div>
            )}
          </div>

          {heading && <h1 className="font-heading text-xl font-bold sm:text-2xl">{heading}</h1>}

          <div className="flex items-center justify-between gap-3">
            {previous ? (
              <Button asChild variant="outline">
                <Link href={learnPath(slug, previous)} prefetch={false}><ChevronLeft className="size-4 rtl:rotate-180" /> {tr(locale, "Previous", "السابق")}</Link>
              </Button>
            ) : <span />}
            {next && (
              <Button asChild>
                <Link href={learnPath(slug, next)} prefetch={false}>{tr(locale, "Next", "التالي")} <ChevronRight className="size-4 rtl:rotate-180" /></Link>
              </Button>
            )}
          </div>

          {me.enrolled && me.progressPercent === 100 && (
            <div className="rounded-2xl border border-emerald-600/30 bg-emerald-50 p-5 dark:bg-emerald-950/30">
              <p className="font-semibold">{tr(locale, "You finished the course. Your certificate is ready.", "أنهيت الدورة. شهادتك جاهزة.")}</p>
              <Button asChild className="mt-3">
                <Link href="/student/recorded-courses">{tr(locale, "Get my certificate", "احصل على شهادتي")}</Link>
              </Button>
            </div>
          )}
        </div>

        <aside className="lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto">
          <CurriculumList
            slug={slug}
            curriculum={me.curriculum}
            locale={locale}
            activeId={lessonId}
            progress={{ completedLessonIds: me.completedLessonIds, passedQuizIds: me.passedQuizIds, unlockedAll: unlocked }}
          />
        </aside>
      </div>
    </div>
  );
}

/** Asks the server for this lesson's content, then shows the player or the quiz. */
function LessonContent({
  lessonId, title, me, track, onDone,
}: {
  lessonId: string;
  title: string;
  me: recorded.LearnerCourse;
  track: boolean;
  onDone: () => void;
}) {
  const locale = useLocale();
  const [playback, setPlayback] = React.useState<recorded.Playback | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  // Fixed at the start: a later reload of progress must not move the video.
  const [startAt] = React.useState(() => (me.completedLessonIds.includes(lessonId) ? 0 : me.positions[lessonId] ?? 0));

  React.useEffect(() => {
    let cancelled = false;
    void recorded.getPlayback(lessonId).then((r) => {
      if (cancelled) return;
      if (r.ok) setPlayback(r.data);
      else setError(r.error);
    });
    return () => { cancelled = true; };
  }, [lessonId]);

  if (error) {
    return (
      <p className="grid aspect-video place-items-center px-6 text-center text-sm text-destructive">
        {/* The reason is for staff; a student only needs to know what to do. */}
        {me.isStaff ? error : tr(locale, "This lesson cannot be opened right now. Reload the page, or contact us if it continues.", "تعذر فتح هذا الدرس الآن. أعد تحميل الصفحة، أو تواصل معنا إذا استمرت المشكلة.")}
      </p>
    );
  }
  if (!playback) return <div className="grid aspect-video place-items-center bg-muted"><Loader2 className="size-7 animate-spin text-muted-foreground" /></div>;

  return (
    <>
      {playback.type === "quiz"
        ? <QuizRunner quizId={playback.quizId} onPassed={onDone} />
        : <LessonPlayer lessonId={lessonId} title={title} playback={playback} startAt={startAt} track={track} onCompleted={onDone} />}
      {playback.attachments.length > 0 && (
        <div className="border-t border-border/70 p-4">
          <p className="mb-2 text-sm font-semibold">{tr(locale, "Attachments", "المرفقات")}</p>
          <ul className="space-y-1.5">
            {playback.attachments.map((a) => (
              <li key={a._id}>
                <a href={a.url} download={`${a.name}.pdf`} className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
                  <FileDown className="size-4" /> {a.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
