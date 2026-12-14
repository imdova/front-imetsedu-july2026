"use client";

import * as React from "react";
import { FileQuestion, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, NativeSelect, Table, useAction } from "./shared";
import { SectionCard } from "./ui";

const choice = (textEn = "", textAr = "", isCorrect = false) => ({ textEn, textAr, isCorrect });
const TRUE_FALSE = () => [choice("True", "صح", true), choice("False", "خطأ")];
const blank = (): recorded.AdminQuestion => ({
  type: "single", promptEn: "", promptAr: "", explanationEn: "", explanationAr: "",
  choices: [choice("", "", true), choice()],
});

/** Only the fields the API accepts; it refuses anything extra. */
const clean = (q: recorded.AdminQuestion): recorded.AdminQuestion => ({
  ...(q._id ? { _id: q._id } : {}),
  type: q.type,
  promptEn: q.promptEn ?? "",
  promptAr: q.promptAr ?? "",
  explanationEn: q.explanationEn ?? "",
  explanationAr: q.explanationAr ?? "",
  choices: q.choices.map((c) => ({ ...(c._id ? { _id: c._id } : {}), textEn: c.textEn ?? "", textAr: c.textAr ?? "", isCorrect: !!c.isCorrect })),
});

function problem(q: recorded.AdminQuestion, index: number): string | null {
  const label = `Question ${index + 1}`;
  if (!q.promptEn.trim() && !q.promptAr.trim()) return `${label}: write the question`;
  if (q.choices.length < 2 || q.choices.some((c) => !c.textEn.trim() && !c.textAr.trim())) return `${label}: fill in at least two choices`;
  const right = q.choices.filter((c) => c.isCorrect).length;
  if (q.type === "multiple" ? right < 1 : right !== 1) return `${label}: mark the correct answer`;
  return null;
}

function QuizDialog({ quiz, onClose }: { quiz: recorded.AdminQuiz; onClose: () => void }) {
  const { busy, run } = useAction();
  const [form, setForm] = React.useState({
    titleEn: quiz.titleEn,
    titleAr: quiz.titleAr ?? "",
    passingScore: quiz.passingScore,
    attemptsAllowed: quiz.attemptsAllowed,
    timeLimitMinutes: quiz.timeLimitMinutes,
    shuffleQuestions: quiz.shuffleQuestions,
    shuffleAnswers: quiz.shuffleAnswers,
    required: quiz.required,
  });
  const [questions, setQuestions] = React.useState<recorded.AdminQuestion[]>(() => quiz.questions.map(clean));
  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }));
  const change = (index: number, patch: Partial<recorded.AdminQuestion>) =>
    setQuestions((all) => all.map((q, i) => (i === index ? { ...q, ...patch } : q)));

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const issue = questions.map(problem).find(Boolean);
    if (issue) {
      toast.error(issue);
      return;
    }
    if (await run(() => recorded.adminUpdateQuiz(quiz._id, { ...form, questions: questions.map(clean) }), "Quiz saved")) onClose();
  }

  const toggle = (key: "shuffleQuestions" | "shuffleAnswers" | "required", label: string) => (
    <label className="flex items-center gap-2 text-sm">
      <Checkbox checked={form[key]} onCheckedChange={(v) => set(key, v === true)} /> {label}
    </label>
  );
  const number = (key: "passingScore" | "attemptsAllowed" | "timeLimitMinutes", max?: number) => (
    <Input type="number" min={0} max={max} value={form[key]} onChange={(e) => set(key, Math.max(0, Math.floor(Number(e.target.value) || 0)))} />
  );

  return (
    <Dialog open onOpenChange={(open) => !open && !busy && onClose()}>
      <DialogContent className="max-h-[92svh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Edit quiz</DialogTitle>
          <DialogDescription>Answers and explanations are shown to students only after they submit.</DialogDescription>
        </DialogHeader>
        <form onSubmit={save} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Title (English)"><Input value={form.titleEn} onChange={(e) => set("titleEn", e.target.value)} required /></Field>
            <Field label="Title (Arabic)"><Input value={form.titleAr} onChange={(e) => set("titleAr", e.target.value)} dir="rtl" /></Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Pass mark (%)">{number("passingScore", 100)}</Field>
            <Field label="Attempts allowed" hint="0 = unlimited">{number("attemptsAllowed")}</Field>
            <Field label="Time limit (minutes)" hint="0 = no limit">{number("timeLimitMinutes")}</Field>
          </div>
          <div className="flex flex-wrap gap-4">
            {toggle("required", "Required for the certificate")}
            {toggle("shuffleQuestions", "Shuffle questions")}
            {toggle("shuffleAnswers", "Shuffle answers")}
          </div>

          {questions.map((q, i) => (
            <fieldset key={q._id ?? `new-${i}`} className="space-y-3 rounded-xl border border-border/70 p-3">
              <legend className="px-1 text-sm font-semibold">Question {i + 1}</legend>
              <div className="flex gap-2">
                <NativeSelect
                  aria-label="Question type"
                  value={q.type}
                  onChange={(e) => {
                    const type = e.target.value as recorded.QuestionType;
                    let choices = type === "truefalse" ? TRUE_FALSE() : q.choices;
                    // One right answer only, when switching away from "multiple".
                    if (type === "single") {
                      const first = choices.findIndex((c) => c.isCorrect);
                      choices = choices.map((c, x) => ({ ...c, isCorrect: x === Math.max(0, first) }));
                    }
                    change(i, { type, choices });
                  }}
                >
                  <option value="single">One correct answer</option>
                  <option value="multiple">Several correct answers</option>
                  <option value="truefalse">True or false</option>
                </NativeSelect>
                <Button type="button" variant="ghost" size="icon" aria-label="Remove question" onClick={() => setQuestions((all) => all.filter((_q, x) => x !== i))}>
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <Textarea rows={2} value={q.promptEn} onChange={(e) => change(i, { promptEn: e.target.value })} placeholder="Question (English)" />
                <Textarea rows={2} value={q.promptAr} onChange={(e) => change(i, { promptAr: e.target.value })} placeholder="السؤال (بالعربية)" dir="rtl" />
              </div>
              {q.choices.map((c, x) => (
                <div key={c._id ?? x} className="flex items-center gap-2">
                  <input
                    type={q.type === "multiple" ? "checkbox" : "radio"}
                    name={`correct-${i}`}
                    checked={c.isCorrect}
                    aria-label={`Choice ${x + 1} is correct`}
                    className="size-4 accent-primary"
                    onChange={(e) => change(i, {
                      choices: q.choices.map((other, y) => ({
                        ...other,
                        isCorrect: q.type === "multiple" ? (y === x ? e.target.checked : other.isCorrect) : y === x,
                      })),
                    })}
                  />
                  <Input value={c.textEn} placeholder="Choice (English)" onChange={(e) => change(i, { choices: q.choices.map((o, y) => (y === x ? { ...o, textEn: e.target.value } : o)) })} />
                  <Input value={c.textAr} placeholder="الاختيار" dir="rtl" onChange={(e) => change(i, { choices: q.choices.map((o, y) => (y === x ? { ...o, textAr: e.target.value } : o)) })} />
                  {q.type !== "truefalse" && (
                    <Button type="button" variant="ghost" size="icon" aria-label="Remove choice" disabled={q.choices.length <= 2} onClick={() => change(i, { choices: q.choices.filter((_c, y) => y !== x) })}>
                      <Trash2 className="size-4" />
                    </Button>
                  )}
                </div>
              ))}
              {q.type !== "truefalse" && q.choices.length < 10 && (
                <Button type="button" variant="ghost" size="sm" onClick={() => change(i, { choices: [...q.choices, choice()] })}>
                  <Plus className="size-4" /> Add choice
                </Button>
              )}
              <div className="grid gap-2 sm:grid-cols-2">
                <Textarea rows={2} value={q.explanationEn} onChange={(e) => change(i, { explanationEn: e.target.value })} placeholder="Explanation (optional)" />
                <Textarea rows={2} value={q.explanationAr} onChange={(e) => change(i, { explanationAr: e.target.value })} placeholder="الشرح (اختياري)" dir="rtl" />
              </div>
            </fieldset>
          ))}

          <div className="flex flex-wrap justify-between gap-2">
            <Button type="button" variant="outline" onClick={() => setQuestions((all) => [...all, blank()])}>
              <Plus className="size-4" /> Add question
            </Button>
            <Button type="submit" disabled={busy}>
              {busy && <Loader2 className="size-4 animate-spin" />} Save quiz
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function QuizEditor({ course }: { course: recorded.AdminCourse }) {
  const { busy, run } = useAction();
  const [editing, setEditing] = React.useState<string | null>(null);
  const [doomed, setDoomed] = React.useState<recorded.AdminQuiz | null>(null);
  const [title, setTitle] = React.useState("");
  const quiz = course.quizzes.find((q) => q._id === editing);

  return (
    <SectionCard icon={FileQuestion} title="Quizzes" description="Write questions here, then attach a quiz to a lesson or use it as the final exam.">
      <form
        className="flex flex-wrap gap-2"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!title.trim()) return;
          const created = await run(() => recorded.adminCreateQuiz(course._id, { titleEn: title.trim() }), "Quiz created");
          if (created) {
            setTitle("");
            setEditing(created._id);
          }
        }}
      >
        <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New quiz title" className="min-w-40 flex-1" />
        <Button type="submit" variant="outline" disabled={busy}><Plus className="size-4" /> Add quiz</Button>
      </form>

      <Table head={["Quiz", "Questions", "Pass mark", "Required", ""]} empty={course.quizzes.length === 0}>
        {course.quizzes.map((q) => (
          <tr key={q._id}>
            <td>{q.titleEn}{course.finalExamQuizId === q._id && <span className="ms-2 text-xs text-primary">final exam</span>}</td>
            <td>{q.questions.length}</td>
            <td>{q.passingScore}%</td>
            <td>{q.required ? "Yes" : "No"}</td>
            <td>
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon" aria-label={`Edit ${q.titleEn}`} onClick={() => setEditing(q._id)}><Pencil className="size-4" /></Button>
                <Button variant="ghost" size="icon" aria-label={`Delete ${q.titleEn}`} onClick={() => setDoomed(q)}><Trash2 className="size-4 text-destructive" /></Button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {quiz && <QuizDialog key={quiz._id} quiz={quiz} onClose={() => setEditing(null)} />}
      <ConfirmModal
        isOpen={!!doomed}
        onClose={() => setDoomed(null)}
        title="Delete this quiz?"
        description={`"${doomed?.titleEn}" and its students' attempts. This cannot be undone.`}
        confirmText="Delete"
        loading={busy}
        onConfirm={async () => {
          if (doomed) await run(() => recorded.adminDeleteQuiz(doomed._id), "Quiz deleted");
          setDoomed(null);
        }}
      />
    </SectionCard>
  );
}
