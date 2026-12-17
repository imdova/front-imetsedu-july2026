"use client";

import * as React from "react";
import { toast } from "sonner";

import { dal } from "@/lib/dal/public";
import type { JoinInfo } from "@/lib/dal/graduates";
import { countries } from "@/constants/countries";
import { Link } from "@/i18n/navigation";
import { GraduateJoinCard } from "./graduate-join-card";
import { SPECIALITIES, type JoinLabels } from "./graduate-join-labels";

const HEAD = { fontFamily: "var(--font-montserrat), var(--font-arabic), 'Segoe UI', sans-serif" } as const;
const BODY = { fontFamily: "var(--font-heading), var(--font-arabic), 'Segoe UI', sans-serif" } as const;

const FOCUS = "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#EDAE5A]";
const FIELD = `box-border w-full rounded-[10px] border-[1.5px] border-[#8483A6] bg-white px-3.5 text-base text-[#0B0A3D] ${FOCUS}`;
const INPUT = `${FIELD} h-[50px]`;
const BTN = `inline-flex min-h-12 items-center justify-center rounded-[10px] px-[22px] font-bold ${FOCUS}`;
const ERR = "m-0 text-[15px] font-semibold text-[#B3261E]";
const H2 = "m-0 text-[22px] font-bold tracking-[-0.01em]";
const SECTION = "flex flex-col gap-5 border-t border-[#D9D9EC] pt-7";
const CHECK = "mt-px size-6 flex-none accent-[#1411BA]";

const fmt = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");

/** Student self-submission: photo, name, country, speciality, WhatsApp, optional details, permissions. */
export function GraduateJoinForm({
  slug, cohort, labels: L, locale,
}: { slug: string; cohort: JoinInfo; labels: JoinLabels; locale: string }) {
  const isAr = locale === "ar";
  const [first, setFirst] = React.useState("");
  const [last, setLast] = React.useState("");
  const [country, setCountry] = React.useState(() => (countries.some((c) => c.name === cohort.country) ? cohort.country! : ""));
  const [spec, setSpec] = React.useState("");
  const [wa, setWa] = React.useState("");
  const [job, setJob] = React.useState("");
  const [work, setWork] = React.useState("");
  const [li, setLi] = React.useState("");
  const [quote, setQuote] = React.useState("");
  const [ok1, setOk1] = React.useState(false);
  const [ok2, setOk2] = React.useState(false);
  const [photo, setPhoto] = React.useState<File | null>(null);
  const [preview, setPreview] = React.useState("");
  const [badPhoto, setBadPhoto] = React.useState(false);
  const [tried, setTried] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [serverErr, setServerErr] = React.useState("");
  const [done, setDone] = React.useState<string | null>(null);

  React.useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const f = first.trim(), l = last.trim();
  const miss = {
    photo: !photo, first: !f, last: !l, country: !country, spec: !spec,
    wa: wa.replace(/\D/g, "").length < 8, ok1: !ok1,
  };
  const anyMiss = Object.values(miss).some(Boolean);

  const onPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; e.target.value = "";
    if (!file) return;
    if (!/^image\/(png|jpeg)$/.test(file.type) || file.size > 8 * 1024 * 1024) { setBadPhoto(true); return; }
    setBadPhoto(false); setPhoto(file); setPreview(URL.createObjectURL(file));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (anyMiss || !photo) { setTried(true); return; }
    setTried(false); setServerErr(""); setSubmitting(true);
    const r = await dal.graduates.submitGraduate(slug, {
      firstName: f, lastName: l, country, speciality: spec, photo,
      whatsapp: wa.trim(), jobTitle: job, workplace: work, linkedin: li, comment: quote,
      consentGallery: ok1, consentMarketing: ok2,
    });
    setSubmitting(false);
    if (!r.ok) { setServerErr(r.error); toast.error(r.error); return; }
    setDone(r.data.name);
  };

  /* Card text derived from the cohort record ("Healthcare Quality - Cohort 43"). */
  const parts = cohort.name.split(/\s+[-–—]\s+/);
  const eyebrow = parts.join(", ");
  const cohortLabel = parts[parts.length - 1];
  const hasProgram = !!cohort.programTitle;
  const line1 = hasProgram ? cohort.programTitle! : "Professional Diploma in";
  const line2 = hasProgram ? (cohort.programTitleAccent ?? "") : `${parts[0]} Management`;
  const v = { cohort: eyebrow };

  const card = (
    <aside className="sticky top-24 flex min-w-[min(300px,100%)] flex-[0_1_420px] flex-col gap-3.5">
      <GraduateJoinCard
        first={f || (l ? "" : "Your")} last={l || (f ? "" : "name")} photo={preview}
        cohortLabel={cohortLabel} programLine1={line1} programLine2={line2} alt={L.cardAlt} photoAlt={L.cardPhotoAlt}
      />
      <p className="m-0 text-center text-[15px] text-[#55547A]">{L.cardCaption}</p>
    </aside>
  );

  const shell = "flex flex-wrap items-start gap-x-[72px] gap-y-12";
  const column = "flex min-w-0 flex-[1_1_520px] flex-col";

  if (cohort.formEnabled === false) {
    return (
      <div className={shell} style={BODY}>
        <div className={`${column} gap-4`}>
          <h1 className="m-0 text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.1] tracking-[-0.02em]" style={HEAD}>{L.closedTitle}</h1>
          <p className="m-0 max-w-[34em] text-lg leading-relaxed text-[#34335C]">{fmt(L.closedText, v)}</p>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className={shell} style={BODY}>
        <div className={`${column} gap-7`}>
          <h1 className="m-0 text-[clamp(38px,4.8vw,60px)] font-extrabold leading-[1.04] tracking-[-0.03em] [overflow-wrap:anywhere]" style={HEAD}>
            {fmt(L.doneTitle, { name: f || done })}
          </h1>
          <p className="m-0 max-w-[32em] text-[19px] leading-relaxed text-[#34335C]">{L.doneIntro}</p>
          <ol className="m-0 flex list-decimal flex-col gap-5 ps-6 text-lg font-bold text-[#1411BA]">
            {([[L.step1, L.step1Text], [L.step2, fmt(L.step2Text, v)]] as const).map(([t, d]) => (
              <li key={t} className="ps-1.5">
                <p className="m-0 text-lg font-bold text-[#0B0A3D]">{t}</p>
                <p className="mx-0 mb-0 mt-1 text-[17px] font-normal leading-normal text-[#34335C]">{d}</p>
              </li>
            ))}
          </ol>
          {cohort.status === "published" && (
            <div className="flex flex-wrap gap-3.5">
              <Link href={`/graduates/${slug}`} className={`${BTN} min-h-[54px] bg-[#EDAE5A] text-[17px] text-[#0B0A3D] no-underline`}>
                {fmt(L.seePage, { cohort: cohortLabel })}
              </Link>
            </div>
          )}
        </div>
        {card}
      </div>
    );
  }

  const field = (id: string, label: React.ReactNode, error: boolean, errText: string, control: React.ReactNode, hint?: string) => (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-base font-semibold">{label}</label>
      {hint && <p className="m-0 text-[15px] leading-snug text-[#55547A]">{hint}</p>}
      {control}
      {error && <p role="alert" className={ERR}>{errText}</p>}
    </div>
  );
  const opt = (label: string) => <> {label} <span className="font-normal text-[#55547A]">{L.optional}</span></>;
  const twoCols = "grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-5";
  const showErr = (k: keyof typeof miss) => tried && miss[k];

  return (
    <div className={shell} style={BODY}>
      <form onSubmit={submit} noValidate className={`${column} gap-[30px]`}>
        <div className="flex flex-col gap-3.5">
          <p className="m-0 text-[17px] font-semibold text-[#1411BA]">{eyebrow}</p>
          <h1 className="m-0 text-[clamp(36px,4.4vw,54px)] font-extrabold leading-[1.05] tracking-[-0.03em]" style={HEAD}>{L.title}</h1>
          <p className="m-0 max-w-[34em] text-lg leading-relaxed text-[#34335C]">{fmt(L.intro, v)}</p>
        </div>

        <section className={SECTION}>
          <h2 className={H2} style={HEAD}>{L.secCard}</h2>
          <div className="flex min-w-0 flex-col gap-2">
            <p className="m-0 text-base font-semibold">{L.photoTitle}</p>
            <p className="m-0 text-[15px] leading-snug text-[#55547A]">{L.photoHelp}</p>
            <div className="flex flex-wrap items-center gap-x-[22px] gap-y-3.5">
              <input id="photo" type="file" accept="image/png,image/jpeg" onChange={onPhoto} className="peer sr-only" />
              <label
                htmlFor="photo"
                className={`${BTN} cursor-pointer border-[1.5px] border-[#1411BA] bg-white text-[#1411BA] peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#EDAE5A]`}
              >
                {photo ? L.photoChange : L.photoChoose}
              </label>
            </div>
            {(badPhoto || showErr("photo")) && <p role="alert" className={ERR}>{L.photoErr}</p>}
          </div>

          <div className={twoCols}>
            {field("first", L.firstName, showErr("first"), L.firstErr,
              <input id="first" type="text" autoComplete="given-name" value={first} onChange={(e) => setFirst(e.target.value)} className={INPUT} />)}
            {field("last", L.lastName, showErr("last"), L.lastErr,
              <input id="last" type="text" autoComplete="family-name" value={last} onChange={(e) => setLast(e.target.value)} className={INPUT} />)}
          </div>
          <p className="-mt-2 mb-0 text-[15px] text-[#55547A]">{L.nameHelp}</p>

          <div className={twoCols}>
            {field("country", L.country, showErr("country"), L.countryErr,
              <select id="country" value={country} onChange={(e) => setCountry(e.target.value)} className={INPUT}>
                <option value="">{L.countryChoose}</option>
                {countries.map((c) => <option key={c.code} value={c.name}>{isAr ? (c.nameAr ?? c.name) : c.name}</option>)}
              </select>)}
            {field("spec", L.speciality, showErr("spec"), L.specErr,
              <select id="spec" value={spec} onChange={(e) => setSpec(e.target.value)} className={INPUT}>
                <option value="">{L.countryChoose}</option>
                {SPECIALITIES.map((s) => <option key={s.value} value={s.value}>{L[s.key]}</option>)}
              </select>)}
          </div>
        </section>

        <section className={SECTION}>
          <h2 className={H2} style={HEAD}>{L.secContact}</h2>
          {field("wa", L.whatsapp, showErr("wa"), L.whatsappErr,
            <input id="wa" type="tel" dir="ltr" autoComplete="tel" value={wa} onChange={(e) => setWa(e.target.value)} className={`${INPUT} ${isAr ? "text-end" : ""}`} />,
            L.whatsappHelp)}
        </section>

        <section className={SECTION}>
          <h2 className={H2} style={HEAD}>{L.secMore}</h2>
          <div className={twoCols}>
            {field("job", opt(L.job), false, "", <input id="job" type="text" autoComplete="organization-title" value={job} onChange={(e) => setJob(e.target.value)} className={INPUT} />)}
            {field("work", opt(L.workplace), false, "", <input id="work" type="text" autoComplete="organization" value={work} onChange={(e) => setWork(e.target.value)} className={INPUT} />)}
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor="li" className="text-base font-semibold">{opt(L.linkedin)}</label>
            <input id="li" type="url" dir="ltr" autoComplete="url" value={li} onChange={(e) => setLi(e.target.value)} className={`${INPUT} ${isAr ? "text-end" : ""}`} />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor="quote" className="text-base font-semibold">{opt(L.quote)}</label>
            <textarea id="quote" rows={3} maxLength={1000} value={quote} onChange={(e) => setQuote(e.target.value)} className={`${FIELD} h-24 resize-y px-3.5 py-3`} />
          </div>
        </section>

        <section className={SECTION}>
          <h2 className={H2} style={HEAD}>{L.secPermission}</h2>
          <div className="flex items-start gap-3.5">
            <input id="ok1" type="checkbox" checked={ok1} onChange={(e) => setOk1(e.target.checked)} className={CHECK} />
            <label htmlFor="ok1" className="text-base leading-normal">{L.ok1}</label>
          </div>
          {showErr("ok1") && <p role="alert" className={ERR}>{L.ok1Err}</p>}
          <div className="flex items-start gap-3.5">
            <input id="ok2" type="checkbox" checked={ok2} onChange={(e) => setOk2(e.target.checked)} className={CHECK} />
            <label htmlFor="ok2" className="text-base leading-normal">{L.ok2} <span className="text-[#55547A]">{L.optional}</span></label>
          </div>
        </section>

        <div className="flex flex-col gap-3">
          <button type="submit" disabled={submitting} className={`${BTN} min-h-[58px] w-full cursor-pointer border-0 bg-[#1411BA] text-lg text-white disabled:cursor-wait disabled:opacity-70`}>
            {submitting ? L.sending : L.submit}
          </button>
          {tried && anyMiss && <p role="alert" className="m-0 text-base font-semibold text-[#B3261E]">{L.formErr}</p>}
          {serverErr && <p role="alert" className="m-0 text-base font-semibold text-[#B3261E]">{serverErr}</p>}
        </div>
      </form>
      {card}
    </div>
  );
}
