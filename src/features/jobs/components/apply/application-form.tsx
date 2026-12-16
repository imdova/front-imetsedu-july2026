"use client";

import * as React from "react";

import { countStopped, submitApplication } from "@/lib/dal/jobs";

import { findJob, type Job, type StopReason } from "../../jobs.config";
import { captureAttribution, readAttribution } from "../../lib/attribution";
import { countWords, isEmail, isLinkedin, normalizeEgyptPhone } from "../../lib/validation";
import { Mixed } from "../mixed";
import { VoiceRecorder, type Voice } from "./voice-recorder";

type View = 1 | 2 | 3 | 4 | "stopped" | "success";
type Errors = Partial<Record<string, string>>;

/** The text answers, which survive a refresh. Files and consent do not. */
interface Draft {
  english: string;
  salesExperience: string;
  soldTo: string;
  availability: string;
  reply: string;
  replyPasted: boolean;
  name: string;
  phone: string;
  email: string;
  area: string;
  linkedin: string;
}

const EMPTY: Draft = {
  english: "",
  salesExperience: "",
  soldTo: "",
  availability: "",
  reply: "",
  replyPasted: false,
  name: "",
  phone: "",
  email: "",
  area: "",
  linkedin: "",
};

const draftKey = (slug: string) => `imets_job_draft:${slug}`;

function loadDraft(slug: string): { draft: Draft; step: number } {
  try {
    const saved = JSON.parse(localStorage.getItem(draftKey(slug)) ?? "null") as (Partial<Draft> & { step?: number }) | null;
    if (saved) {
      const draft = { ...EMPTY };
      for (const key of Object.keys(EMPTY) as (keyof Draft)[]) {
        if (typeof saved[key] === typeof EMPTY[key]) Object.assign(draft, { [key]: saved[key] });
      }
      return { draft, step: Number(saved.step) || 1 };
    }
  } catch {
    // Unreadable or blocked storage: start clean.
  }
  return { draft: EMPTY, step: 1 };
}

function stopReason(job: Job, d: Draft): StopReason | null {
  if (job.stop.english.includes(d.english)) return "english";
  if (job.stop.salesExperience.includes(d.salesExperience)) return "experience";
  if (job.stop.availability.includes(d.availability)) return "availability";
  return null;
}

const fitAnswered = (d: Draft) => Boolean(d.english && d.salesExperience && d.soldTo && d.availability);

/** The furthest step the answers in hand allow. */
function reachable(job: Job, view: View, draft: Draft, voice: Voice | null): View {
  if (view === "success") return 1;
  if (view === "stopped") return stopReason(job, draft) ? "stopped" : 1;
  if (view === 1 || !fitAnswered(draft) || stopReason(job, draft)) return 1;
  const words = countWords(draft.reply);
  if (view === 2 || words < job.replyWords.min || words > job.replyWords.max) return 2;
  if (view === 3 || !voice) return 3;
  return 4;
}

const CARD = "box-border rounded-3xl bg-white p-[clamp(22px,4.5vw,52px)]";
const TITLE = "m-0 text-[clamp(28px,3.4vw,40px)] leading-[1.4] font-extrabold text-[#051A4A] outline-none";
const INTRO = "m-0 mt-2 text-[18px] leading-[1.8] text-[#475569]";
const BUTTON =
  "box-border inline-flex min-h-14 cursor-pointer items-center justify-center gap-2.5 rounded-full py-2 text-[18px] leading-[normal] font-bold outline-offset-4";
const INPUT =
  "box-border block min-h-[54px] w-full rounded-xl border-[1.5px] border-[#AEBBD3] bg-white px-4 py-2.5 text-[17px] leading-[normal] font-medium text-[#051A4A] placeholder:text-[#757575]";

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="m-0 mt-2 text-[16px] font-semibold text-[#B42318]">
      <Mixed>{children}</Mixed>
    </p>
  );
}

export function ApplicationForm({ slug, isOpen }: { slug: string; isOpen: boolean }) {
  const job = findJob(slug)!;
  const copy = job.apply;

  const [ready, setReady] = React.useState(false);
  const [view, setView] = React.useState<View>(1);
  const [draft, setDraft] = React.useState<Draft>(EMPTY);
  const [voice, setVoice] = React.useState<Voice | null>(null);
  const [cv, setCv] = React.useState<File | null>(null);
  const [consent, setConsent] = React.useState(false);
  const [errors, setErrors] = React.useState<Errors>({});
  const [sending, setSending] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [failure, setFailure] = React.useState<string | null>(null);
  const [closed, setClosed] = React.useState(!isOpen);

  const heading = React.useRef<HTMLHeadingElement>(null);
  const root = React.useRef<HTMLDivElement>(null);
  const trap = React.useRef<HTMLInputElement>(null);
  const busy = React.useRef(false);
  const done = React.useRef(false);
  const moved = React.useRef(false);
  const rewound = React.useRef(false);
  const latest = React.useRef({ draft, voice });
  latest.current = { draft, voice };

  /* ------------------------------------------------------------ history --- */

  const show = React.useCallback((next: View) => {
    moved.current = true;
    setErrors({});
    setFailure(null);
    setView(next);
  }, []);

  /** Next keeps its router state in `history.state`, so entries are added to it. */
  const entry = (next: View) => ({ ...window.history.state, jobView: next });

  const goTo = (next: View) => {
    window.history.pushState(entry(next), "");
    show(next);
  };

  React.useEffect(() => {
    captureAttribution();
    const saved = loadDraft(slug);
    setDraft(saved.draft);
    const current = window.history.state?.jobView as View | undefined;
    const wanted = (current ?? (Math.min(Math.max(saved.step, 1), 4) as View)) as View;
    const start = reachable(job, wanted, saved.draft, null);
    if (current === undefined) {
      // A fresh visit that resumes: rebuild the earlier steps so Back works.
      window.history.replaceState(entry(1), "");
      for (let step = 2; typeof start === "number" && step <= start; step++) {
        window.history.pushState(entry(step as View), "");
      }
    } else if (typeof current === "number" && typeof start === "number" && start < current) {
      // Step back to that step's own entry, or Back would show it twice. Once:
      // development mode runs this effect again before the browser has moved.
      if (!rewound.current) window.history.go(start - current);
      rewound.current = true;
    } else if (start !== current) {
      window.history.replaceState(entry(start), "");
    }
    // The recording cannot be saved, so say why step 4 turned into step 3.
    let notice: Errors | null = wanted === 4 && start === 3 ? { voice: copy.english.errors.lost } : null;
    setView(start);
    if (notice) setErrors(notice);
    setReady(true);

    const onPop = (event: PopStateEvent) => {
      const asked = (event.state?.jobView ?? 1) as View;
      if (done.current) return;
      show(reachable(job, asked, latest.current.draft, latest.current.voice));
      if (notice) setErrors(notice);
      notice = null;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
    // Runs once: the job does not change under a mounted form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  // A step change moves focus to the new heading.
  React.useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [view]);

  React.useEffect(() => {
    if (!ready || done.current) return;
    try {
      const step = typeof view === "number" ? view : 1;
      localStorage.setItem(draftKey(slug), JSON.stringify({ ...draft, step }));
    } catch {
      // Storage can be blocked; only the refresh protection is lost.
    }
  }, [ready, draft, view, slug]);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  };

  function fail(next: Errors, order: string[]) {
    setErrors(next);
    const first = order.find((key) => next[key]);
    if (!first) return;
    requestAnimationFrame(() => {
      const holder = root.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
      holder?.querySelector<HTMLElement>("input:not([type=hidden]), textarea, button")?.focus();
      holder?.scrollIntoView({ block: "center" });
    });
  }

  /* -------------------------------------------------------------- steps --- */

  function submitFit() {
    const names = copy.fit.questions.map((q) => q.name);
    const next: Errors = {};
    for (const name of names) if (!draft[name]) next[name] = copy.fit.required;
    if (Object.keys(next).length) return fail(next, names);

    const reason = stopReason(job, draft);
    if (!reason) return goTo(2);

    const counted = `imets_job_stop:${slug}:${reason}`;
    if (!sessionStorage.getItem(counted)) {
      sessionStorage.setItem(counted, "1");
      // Choices only: nothing here says who this was.
      void countStopped(slug, {
        english: draft.english,
        salesExperience: draft.salesExperience,
        soldTo: draft.soldTo,
        availability: draft.availability,
      });
    }
    goTo("stopped");
  }

  function submitReply() {
    const words = countWords(draft.reply);
    if (words < job.replyWords.min || words > job.replyWords.max) {
      return fail({ reply: copy.salesCase.error }, ["reply"]);
    }
    goTo(3);
  }

  function submitVoice() {
    if (!voice) return fail({ voice: copy.english.errors.required }, ["voice"]);
    goTo(4);
  }

  async function send() {
    if (busy.current) return;
    const d = copy.details;
    const next: Errors = {};
    if (draft.name.trim().length < 5) next.name = d.fields.name.error;
    const phone = normalizeEgyptPhone(draft.phone);
    if (!phone) next.phone = d.fields.phone.error;
    if (!isEmail(draft.email.trim())) next.email = d.fields.email.error;
    if (draft.area.trim().length < 2) next.area = d.fields.area.error;
    if (!cv) next.cv = d.cv.errors.required;
    if (draft.linkedin.trim() && !isLinkedin(draft.linkedin)) next.linkedin = d.fields.linkedin.error;
    if (!consent) next.consent = d.consent.error;
    if (Object.keys(next).length) {
      return fail(next, ["name", "phone", "email", "area", "cv", "linkedin", "consent"]);
    }
    if (!voice) {
      goTo(3);
      return setErrors({ voice: copy.english.errors.required });
    }

    busy.current = true;
    setSending(true);
    setProgress(0);
    setFailure(null);
    setErrors({});

    const from = readAttribution() ?? captureAttribution();
    const form = new FormData();
    const fields: Record<string, string> = {
      english: draft.english,
      salesExperience: draft.salesExperience,
      soldTo: draft.soldTo,
      availability: draft.availability,
      reply: draft.reply.trim(),
      replyPasted: String(draft.replyPasted),
      name: draft.name.trim(),
      phone: phone!,
      email: draft.email.trim(),
      area: draft.area.trim(),
      linkedin: draft.linkedin.trim(),
      consent: "true",
      voiceSource: voice.source,
      voiceSeconds: String(voice.seconds),
      ...from,
      hp_check: trap.current?.value ?? "",
    };
    for (const [key, value] of Object.entries(fields)) form.append(key, value);
    form.append("cv", cv!, cv!.name);
    form.append("voice", voice.blob, voice.fileName);

    const result = await submitApplication(slug, form, setProgress);
    busy.current = false;
    setSending(false);

    if (result.ok) return succeed(result.applicationId);

    if (result.code === "closed") return setClosed(true);
    if (result.code === "not_a_fit") return goTo("stopped");
    if (result.fields) {
      const f = result.fields;
      if (f.voice) {
        const key = f.voice as keyof typeof copy.english.errors;
        setVoice(null);
        goTo(3);
        return setErrors({ voice: copy.english.errors[key] ?? copy.english.errors.failed });
      }
      const server: Errors = {};
      for (const key of ["name", "phone", "email", "area", "linkedin"] as const) {
        if (f[key]) server[key] = d.fields[key].error;
      }
      if (f.cv) server.cv = d.cv.errors[f.cv as keyof typeof d.cv.errors] ?? d.cv.errors.type;
      if (f.consent) server.consent = d.consent.error;
      if (Object.keys(server).length) {
        return fail(server, ["name", "phone", "email", "area", "cv", "linkedin", "consent"]);
      }
    }
    setFailure(result.status === 429 ? d.busy : d.failed);
  }

  function succeed(applicationId: string) {
    done.current = true;
    try {
      localStorage.removeItem(draftKey(slug));
    } catch {
      // Nothing was stored.
    }
    // The standard event, once, and only after the server has the application.
    const sent = `imets_job_sent:${applicationId}`;
    if (!sessionStorage.getItem(sent)) {
      sessionStorage.setItem(sent, "1");
      window.fbq?.("track", "SubmitApplication", { content_name: slug }, { eventID: applicationId });
    }
    window.history.replaceState(entry("success"), "");
    setDraft(EMPTY);
    setVoice(null);
    setCv(null);
    show("success");
  }

  /* ------------------------------------------------------------- render --- */

  const submitStep = (event: React.FormEvent) => {
    event.preventDefault();
    if (view === 1) submitFit();
    else if (view === 2) submitReply();
    else if (view === 3) submitVoice();
    else if (view === 4) void send();
  };

  const title = (text: string) => (
    <h1 ref={heading} tabIndex={-1} className={TITLE}>
      <Mixed>{text}</Mixed>
    </h1>
  );

  const back = (
    <button
      type="button"
      onClick={() => window.history.back()}
      disabled={sending}
      className={`${BUTTON} bg-transparent px-5 text-[#0B3FA8] disabled:opacity-60`}
    >
      {copy.back}
    </button>
  );

  const actions = (label: string, disabled = false) => (
    <div className="mt-10 flex flex-wrap-reverse items-center justify-between gap-3">
      {view !== 1 && back}
      <button
        type="submit"
        disabled={disabled}
        className={`${BUTTON} flex-[0_1_260px] bg-[#1111D4] px-8 text-white transition-[filter] hover:brightness-110 disabled:cursor-wait disabled:opacity-70`}
      >
        {label}
      </button>
    </div>
  );

  const input = (key: "name" | "phone" | "email" | "area" | "linkedin", type: string, autoComplete: string) => {
    const field = copy.details.fields[key];
    const ltr = type !== "text";
    return (
      <div data-field={key} className="min-w-0 flex-[1_1_260px]">
        <label htmlFor={`job-${key}`} className="mb-2 block text-[17px] font-bold text-[#051A4A]">
          <Mixed>{field.label}</Mixed>
        </label>
        <input
          id={`job-${key}`}
          type={type}
          autoComplete={autoComplete}
          dir={ltr ? "ltr" : undefined}
          placeholder={field.placeholder}
          value={draft[key]}
          onChange={(e) => set(key, e.target.value)}
          aria-invalid={errors[key] ? true : undefined}
          aria-describedby={errors[key] ? `job-${key}-error` : undefined}
          className={`${INPUT} ${ltr ? "text-right" : ""}`}
        />
        <ErrorText id={`job-${key}-error`}>{errors[key]}</ErrorText>
      </div>
    );
  };

  const step = typeof view === "number" ? view : null;

  return (
    <div
      ref={root}
      data-clarity-mask="True"
      className="mx-auto box-border max-w-[860px] px-[clamp(16px,4vw,24px)] pt-[clamp(20px,3vw,40px)] pb-16"
    >
      <p className="m-0 mb-[18px] flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[16px] font-bold text-[#051A4A]">
        <span dir="ltr" className="rounded-full bg-[#F4C430] px-4 py-[5px] font-(family-name:--font-jobs-en)">
          {job.type}
        </span>
        <span dir="ltr" lang="en" className="font-(family-name:--font-jobs-en)">
          {job.title}
        </span>
        <span className="font-medium text-[#475569]">
          <Mixed>{copy.summary}</Mixed>
        </span>
      </p>

      {closed ? (
        <div className={CARD}>{title(job.page.closed)}</div>
      ) : !ready ? (
        <div className={`${CARD} min-h-[420px]`} aria-busy="true" />
      ) : (
        <>
          {step && (
            <div className="mb-6">
              <div className="mb-2.5 flex justify-between gap-4 text-[16px] font-bold text-[#051A4A]">
                <span>
                  <Mixed>{`الخطوة ${step} من 4: ${copy.steps[step - 1].name}`}</Mixed>
                </span>
                <span className="font-medium text-[#475569]">
                  <Mixed>{copy.steps[step - 1].time}</Mixed>
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={copy.progressLabel}
                aria-valuemin={0}
                aria-valuemax={4}
                aria-valuenow={step}
                className="h-2 overflow-hidden rounded-lg bg-[#D3DCEC]"
              >
                <div className="h-full rounded-lg bg-[#1111D4]" style={{ width: `${step * 25}%` }} />
              </div>
            </div>
          )}

          <form noValidate onSubmit={submitStep} className={CARD}>
            {view === 1 && (
              <>
                {title(copy.fit.title)}
                <p className={INTRO}>
                  <Mixed>{copy.fit.intro}</Mixed>
                </p>
                <div className="mt-[34px] flex flex-col gap-[34px]">
                  {copy.fit.questions.map((q) => (
                    <fieldset
                      key={q.name}
                      data-field={q.name}
                      aria-describedby={errors[q.name] ? `job-${q.name}-error` : undefined}
                      className="m-0 min-w-0 border-0 p-0"
                    >
                      <legend className="mb-3 p-0 text-[19px] leading-[1.6] font-bold text-[#051A4A]">
                        <Mixed>{q.legend}</Mixed>
                      </legend>
                      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-2.5">
                        {q.choices.map((choice) => (
                          <label
                            key={choice.value}
                            className="box-border flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border-[1.5px] border-[#AEBBD3] bg-white px-[18px] py-2.5 text-[17px] leading-normal font-semibold text-[#051A4A] has-[:checked]:border-[#1111D4] has-[:checked]:bg-[#F2F5FB]"
                          >
                            <input
                              type="radio"
                              name={q.name}
                              value={choice.value}
                              checked={draft[q.name] === choice.value}
                              onChange={() => set(q.name, choice.value)}
                              className="m-0 size-5 flex-none accent-[#1111D4]"
                            />
                            <span>
                              <Mixed>{choice.label}</Mixed>
                            </span>
                          </label>
                        ))}
                      </div>
                      <ErrorText id={`job-${q.name}-error`}>{errors[q.name]}</ErrorText>
                    </fieldset>
                  ))}
                </div>
                {actions(copy.next)}
              </>
            )}

            {view === 2 && (
              <>
                {title(copy.salesCase.title)}
                <p className={INTRO}>
                  <Mixed>{copy.salesCase.intro}</Mixed>
                </p>
                <div className="mt-7 rounded-[18px] bg-[#F2F5FB] p-[clamp(18px,3vw,28px)]">
                  <p className="m-0 mb-3 text-[16px] font-bold text-[#0B3FA8]">
                    <Mixed>{copy.salesCase.persona}</Mixed>
                  </p>
                  <p className="m-0 text-[clamp(19px,2.2vw,23px)] leading-[1.75] font-semibold text-[#051A4A]">
                    <Mixed>{copy.salesCase.message}</Mixed>
                  </p>
                </div>
                <div data-field="reply">
                  <label htmlFor="job-reply" className="mt-7 mb-2 block text-[19px] font-bold text-[#051A4A]">
                    {copy.salesCase.label}
                  </label>
                  <textarea
                    id="job-reply"
                    rows={7}
                    // Follows what is typed; an empty box keeps the page's direction.
                    dir={draft.reply ? "auto" : undefined}
                    value={draft.reply}
                    onChange={(e) => set("reply", e.target.value)}
                    // Allowed, and noted for whoever reads the answer.
                    onPaste={() => set("replyPasted", true)}
                    aria-invalid={errors.reply ? true : undefined}
                    aria-describedby="job-reply-count"
                    className={`${INPUT} min-h-[190px] resize-y leading-[1.8]!`}
                  />
                  <div className="mt-2 flex flex-wrap justify-between gap-x-5 gap-y-1 text-[16px] text-[#475569]">
                    <span>
                      <Mixed>{copy.salesCase.hint}</Mixed>
                    </span>
                    <span id="job-reply-count" aria-live="polite">
                      <Mixed>{copy.salesCase.count(countWords(draft.reply))}</Mixed>
                    </span>
                  </div>
                  <ErrorText id="job-reply-error">{errors.reply}</ErrorText>
                </div>
                {actions(copy.next)}
              </>
            )}

            {view === 3 && (
              <>
                {title(copy.english.title)}
                <p className={INTRO}>
                  <Mixed>{copy.english.intro}</Mixed>
                </p>
                <div data-field="voice">
                  <VoiceRecorder
                    job={job}
                    value={voice}
                    onChange={(next) => {
                      setVoice(next);
                      if (next) setErrors({});
                    }}
                  />
                  <ErrorText id="job-voice-error">{errors.voice}</ErrorText>
                </div>
                <p className="m-0 mt-4 text-[16px] leading-[1.8] text-[#475569]">
                  <Mixed>{copy.english.fair}</Mixed>
                </p>
                {actions(copy.next)}
              </>
            )}

            {view === 4 && (
              <>
                {title(copy.details.title)}
                <p className={INTRO}>
                  <Mixed>{copy.details.intro}</Mixed>
                </p>
                <div className="mt-[30px] flex flex-wrap gap-[22px]">
                  {input("name", "text", "name")}
                  {input("phone", "tel", "tel")}
                  {input("email", "email", "email")}
                  {input("area", "text", "address-level2")}
                </div>

                <div data-field="cv" className="mt-[26px]">
                  <p className="m-0 mb-2 text-[17px] font-bold text-[#051A4A]">
                    <Mixed>{copy.details.cv.label}</Mixed>
                  </p>
                  <label className="relative box-border flex min-h-[92px] cursor-pointer flex-wrap items-center justify-between gap-x-5 gap-y-1 rounded-[14px] border-[1.5px] border-dashed border-[#7C8FB5] bg-[#F8FAFE] px-[22px] py-[18px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#1111D4]">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      aria-describedby={errors.cv ? "job-cv-error" : undefined}
                      className="absolute h-px w-px overflow-hidden opacity-0"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const problem = !/\.(pdf|docx?)$/i.test(file.name)
                          ? "type"
                          : file.size > job.cvMaxBytes
                            ? "too_large"
                            : null;
                        setCv(problem ? null : file);
                        setErrors((x) => ({ ...x, cv: problem ? copy.details.cv.errors[problem] : undefined }));
                      }}
                    />
                    <span className="min-w-0 text-[18px] font-bold break-all text-[#1111D4]">
                      {cv ? <bdi>{cv.name}</bdi> : <Mixed>{copy.details.cv.choose}</Mixed>}
                    </span>
                    <span className="text-[16px] text-[#52607A]">
                      <Mixed>{cv ? copy.details.cv.change : copy.details.cv.hint}</Mixed>
                    </span>
                  </label>
                  <ErrorText id="job-cv-error">{errors.cv}</ErrorText>
                </div>

                <div className="mt-[26px] flex">{input("linkedin", "url", "url")}</div>

                <div data-field="consent">
                  <label className="mt-[26px] flex items-start gap-3 text-[16px] leading-[1.8]">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        setErrors((x) => ({ ...x, consent: undefined }));
                      }}
                      aria-invalid={errors.consent ? true : undefined}
                      className="mx-0 mt-1 mb-0 size-[22px] flex-none accent-[#1111D4]"
                    />
                    <span>
                      <Mixed>{copy.details.consent.label}</Mixed>
                    </span>
                  </label>
                  <ErrorText id="job-consent-error">{errors.consent}</ErrorText>
                </div>

                {/* Honeypot: off screen and out of the tab order. */}
                <div aria-hidden="true" className="absolute h-px w-px overflow-hidden opacity-0">
                  <input ref={trap} type="text" name="hp_check" tabIndex={-1} autoComplete="off" />
                </div>

                {sending && (
                  <div aria-live="polite" className="mt-8">
                    <p className="m-0 mb-2 text-[16px] font-semibold text-[#051A4A]">
                      <Mixed>{`${copy.details.sending} ${progress}%`}</Mixed>
                    </p>
                    <progress
                      max={100}
                      value={progress}
                      className="h-2 w-full overflow-hidden rounded-lg accent-[#1111D4]"
                    />
                  </div>
                )}
                {failure && (
                  <p role="alert" className="m-0 mt-8 text-[16px] font-semibold text-[#B42318]">
                    <Mixed>{failure}</Mixed>
                  </p>
                )}
                {actions(failure ? copy.details.retry : copy.details.submit, sending)}
              </>
            )}

            {view === "stopped" && (
              <>
                {title(copy.notFit.title)}
                <p className={INTRO}>
                  <Mixed>{copy.notFit.reasons[stopReason(job, draft) ?? "english"]}</Mixed>
                </p>
                <p className="m-0 mt-[18px] text-[18px] leading-[1.85]">
                  <Mixed>{copy.notFit.note}</Mixed>
                </p>
                <p className="m-0 mt-[18px] text-[18px] leading-[1.85]">
                  {copy.notFit.wrong}{" "}
                  <button
                    type="button"
                    onClick={() => window.history.back()}
                    className="min-h-11 cursor-pointer border-0 bg-transparent px-1 py-0 text-[18px] leading-[normal] font-bold text-[#1111D4] underline underline-offset-[5px]"
                  >
                    {copy.notFit.review}
                  </button>
                </p>
              </>
            )}

            {view === "success" && (
              <>
                <svg aria-hidden="true" width="60" height="60" viewBox="0 0 64 64" fill="none" className="mb-[18px] inline">
                  <circle cx="32" cy="32" r="32" fill="#F4C430" />
                  <path d="M19 33l9 9 17-19" stroke="#051A4A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {title(copy.success.title)}
                <p className={INTRO}>
                  <Mixed>{copy.success.text}</Mixed>
                </p>
                <div className="mt-7 border-t border-[#D3DCEC] pt-6">
                  <h2 className="m-0 text-[22px] font-extrabold text-[#051A4A]">
                    <Mixed>{copy.success.interviewTitle}</Mixed>
                  </h2>
                  <p className="m-0 mt-2 text-[18px] leading-[1.85]">
                    <Mixed>{copy.success.interviewBefore}</Mixed>
                    <a href={copy.success.interviewHref} className="font-bold text-[#1111D4] underline">
                      {copy.success.interviewLink}
                    </a>
                    <Mixed>{copy.success.interviewAfter}</Mixed>
                  </p>
                </div>
              </>
            )}
          </form>
        </>
      )}
    </div>
  );
}
