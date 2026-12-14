"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { CheckCircle2, Clock, Loader2, XCircle } from "lucide-react";
import { toast } from "sonner";

import * as recorded from "@/lib/dal/recorded";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { field, tr } from "../lib/text";

/** Start → answer → score with explanations. Grading happens on the server. */
export function QuizRunner({ quizId, onPassed }: { quizId: string; onPassed: () => void }) {
  const locale = useLocale();
  const [info, setInfo] = React.useState<recorded.QuizInfo | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [paper, setPaper] = React.useState<recorded.QuizPaper | null>(null);
  const [answers, setAnswers] = React.useState<Record<string, string[]>>({});
  const [result, setResult] = React.useState<recorded.QuizResult | null>(null);
  const [left, setLeft] = React.useState<number | null>(null);
  const [busy, setBusy] = React.useState(false);

  const loadInfo = React.useCallback(() => {
    void recorded.getQuiz(quizId).then((r) => (r.ok ? setInfo(r.data) : setError(r.error)));
  }, [quizId]);
  React.useEffect(loadInfo, [loadInfo]);

  async function begin() {
    setBusy(true);
    const res = await recorded.startQuiz(quizId);
    setBusy(false);
    if (!res.ok) return toast.error(res.error);
    setAnswers({});
    setResult(null);
    setLeft(res.data.secondsLeft);
    setPaper(res.data);
  }

  const submit = React.useCallback(async () => {
    if (!paper) return;
    setBusy(true);
    const res = await recorded.submitQuiz(
      paper.attemptId,
      Object.entries(answers).map(([questionId, choiceIds]) => ({ questionId, choiceIds })),
    );
    setBusy(false);
    setLeft(null);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setPaper(null);
    setResult(res.data);
    if (res.data.passed) onPassed();
    loadInfo();
  }, [paper, answers, onPassed, loadInfo]);

  // The timer submits what is ticked when it reaches zero. The server enforces the limit too.
  const submitRef = React.useRef(submit);
  React.useEffect(() => { submitRef.current = submit; });
  const running = left !== null;
  React.useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setLeft((s) => (s === null ? null : Math.max(0, s - 1))), 1000);
    return () => window.clearInterval(timer);
  }, [running]);
  React.useEffect(() => { if (left === 0) void submitRef.current(); }, [left]);

  function choose(questionId: string, choiceId: string, many: boolean) {
    setAnswers((current) => {
      const chosen = current[questionId] ?? [];
      const next = !many ? [choiceId] : chosen.includes(choiceId) ? chosen.filter((c) => c !== choiceId) : [...chosen, choiceId];
      return { ...current, [questionId]: next };
    });
  }

  if (error) return <p className="p-6 text-sm text-destructive">{error}</p>;
  if (!info) return <div className="grid place-items-center p-10"><Loader2 className="size-6 animate-spin text-muted-foreground" /></div>;

  const attemptsLeft = info.attemptsAllowed ? Math.max(0, info.attemptsAllowed - info.attemptsUsed) : null;

  if (paper) {
    return (
      <form className="space-y-6 p-4 sm:p-6" onSubmit={(e) => { e.preventDefault(); void submit(); }}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-bold">{field(paper, "title", locale)}</h2>
          {left !== null && (
            <span role="timer" className={cn("inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums", left < 60 && "text-destructive")}>
              <Clock className="size-4" /> {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
            </span>
          )}
        </div>
        {paper.questions.map((q, index) => (
          <fieldset key={q._id} className="space-y-2">
            <legend className="mb-2 text-sm font-semibold">
              {index + 1}. {field(q, "prompt", locale)}
              {q.type === "multiple" && (
                <span className="ms-2 text-xs font-normal text-muted-foreground">{tr(locale, "(choose all that apply)", "(اختر كل الإجابات الصحيحة)")}</span>
              )}
            </legend>
            {q.choices.map((c) => (
              <label key={c._id} className="flex cursor-pointer items-center gap-3 rounded-lg border border-border/70 px-3 py-2.5 text-sm has-checked:border-primary has-checked:bg-primary/5">
                <input
                  type={q.type === "multiple" ? "checkbox" : "radio"}
                  name={q._id}
                  checked={(answers[q._id] ?? []).includes(c._id)}
                  onChange={() => choose(q._id, c._id, q.type === "multiple")}
                  className="accent-primary"
                />
                {field(c, "text", locale)}
              </label>
            ))}
          </fieldset>
        ))}
        <Button type="submit" disabled={busy}>
          {busy && <Loader2 className="size-4 animate-spin" />}
          {tr(locale, "Submit answers", "إرسال الإجابات")}
        </Button>
      </form>
    );
  }

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div>
        <h2 className="font-heading text-lg font-bold">{field(info, "title", locale)}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {info.questionCount} {tr(locale, "questions", "أسئلة")} · {tr(locale, "pass mark", "درجة النجاح")} {info.passingScore}%
          {info.timeLimitMinutes ? ` · ${info.timeLimitMinutes} ${tr(locale, "minutes", "دقيقة")}` : ""}
          {attemptsLeft !== null ? ` · ${attemptsLeft} ${tr(locale, "attempts left", "محاولات متبقية")}` : ""}
          {info.required ? "" : ` · ${tr(locale, "optional", "اختياري")}`}
        </p>
        {info.bestScore !== null && (
          <p className={cn("mt-2 text-sm font-semibold", info.passed ? "text-emerald-600" : "text-muted-foreground")}>
            {tr(locale, "Best score", "أعلى درجة")}: {info.bestScore}%{info.passed ? ` · ${tr(locale, "Passed", "ناجح")}` : ""}
          </p>
        )}
      </div>

      {result && (
        <div className="space-y-4">
          <p role="status" className={cn("rounded-xl px-4 py-3 text-sm font-semibold", result.passed ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300" : "bg-destructive/10 text-destructive")}>
            {result.timedOut && `${tr(locale, "Time ran out.", "انتهى الوقت.")} `}
            {result.passed ? tr(locale, "You passed", "لقد نجحت") : tr(locale, "Not passed yet", "لم تنجح بعد")} — {result.score}%
          </p>
          {result.questions.map((q, index) => (
            <div key={q._id} className="rounded-xl border border-border/70 p-4">
              <p className="flex gap-2 text-sm font-semibold">
                {q.correct ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" /> : <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" />}
                <span>{index + 1}. {field(q, "prompt", locale)}</span>
              </p>
              <ul className="mt-2 space-y-1 ps-6 text-sm">
                {q.choices.map((c) => (
                  <li key={c._id} className={cn(c.isCorrect && "font-medium text-emerald-700 dark:text-emerald-400", !c.isCorrect && q.chosen.includes(c._id) && "text-destructive line-through")}>
                    {field(c, "text", locale)}
                    {q.chosen.includes(c._id) && <span className="ms-2 text-xs text-muted-foreground">({tr(locale, "your answer", "إجابتك")})</span>}
                  </li>
                ))}
              </ul>
              {field(q, "explanation", locale) && <p className="mt-2 ps-6 text-sm text-muted-foreground">{field(q, "explanation", locale)}</p>}
            </div>
          ))}
        </div>
      )}

      {attemptsLeft !== 0 ? (
        <Button onClick={() => void begin()} disabled={busy}>
          {busy && <Loader2 className="size-4 animate-spin" />}
          {info.attemptsUsed ? tr(locale, "Try again", "حاول مرة أخرى") : tr(locale, "Start the quiz", "ابدأ الاختبار")}
        </Button>
      ) : (
        <p className="text-sm text-muted-foreground">{tr(locale, "You have used all your attempts.", "استخدمت كل محاولاتك.")}</p>
      )}
    </div>
  );
}
