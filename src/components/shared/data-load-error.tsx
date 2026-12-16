import { AlertTriangle, Lock } from "lucide-react";
import { useLocale } from "next-intl";

import type { Result } from "@integration/lib/api-client";

/**
 * Surfaces failed server-side fetches instead of letting them render as "0".
 *
 * Admin pages commonly reduce a DAL result with `res.ok ? res.data : []`, which
 * turns every failure — an expired token, a permission gate, a backend that is
 * down — into an empty table. The screen then says "No users found", which is a
 * statement about the data rather than about the request, and is wrong in a way
 * nobody can act on: it reads as data loss.
 *
 * This says which source failed and what the API replied, so the actual cause
 * is on screen. 401/403 in particular get a concrete next step, because a stale
 * session is by far the most common reason a populated directory renders empty.
 *
 * A source the signed-in staff member has no permission for is not a failure:
 * it gets one quiet line instead of the alert. `simple` (students, instructors)
 * leaves out source names and API messages.
 *
 * Renders nothing when every source loaded, so a healthy page is unchanged.
 */

export interface FailedSource {
  /** Human label for the thing being fetched, e.g. "Staff directory". */
  label: string;
  error: string;
}

/** Collect the failures from a set of labelled results. */
export function failedSources(entries: [string, Result<unknown>][]): FailedSource[] {
  return entries
    .filter(([, r]) => !r.ok)
    .map(([label, r]) => ({ label, error: (r as { error: string }).error }));
}

const looksLikeAuth = (msg: string) => /unauthor|forbidden|401|403|token|expired|jwt/i.test(msg);

/** The wording of the backend's permission guard. */
const isPermissionDenial = (msg: string) =>
  /missing required permission|restricted to super-admins|forbidden resource/i.test(msg);

const COPY = {
  en: {
    title: "Couldn't load some data — this page is showing less than it should",
    simpleTitle: "We couldn't load some of your information",
    simpleHint: "Reload the page. If it keeps happening, sign out and back in.",
    auth: "This is a session problem, not missing data — your records are still there. Sign out and back in, then reload.",
    other: "The records may still exist. Reload, and if it persists check that the API is reachable.",
    denied: "Not shown, because your role has no access to it:",
    join: ", ",
  },
  ar: {
    title: "تعذّر تحميل بعض البيانات — الصفحة تعرض أقل مما ينبغي",
    simpleTitle: "تعذّر تحميل بعض بياناتك",
    simpleHint: "أعد تحميل الصفحة، وإذا تكرر الأمر فسجّل الخروج ثم الدخول من جديد.",
    auth: "المشكلة في الجلسة وليست في البيانات، وسجلاتك موجودة. سجّل الخروج ثم الدخول وأعد التحميل.",
    other: "قد تكون السجلات موجودة. أعد التحميل، وإذا استمرت المشكلة تأكّد من أن الخادم يعمل.",
    denied: "غير معروض لأن دورك لا يملك صلاحية الوصول إليه:",
    join: "، ",
  },
};

export function DataLoadError({ sources, simple }: { sources: FailedSource[]; simple?: boolean }) {
  const c = useLocale() === "ar" ? COPY.ar : COPY.en;
  if (sources.length === 0) return null;

  const denied = simple ? [] : sources.filter((s) => isPermissionDenial(s.error));
  const failed = sources.filter((s) => !denied.includes(s));
  const authProblem = failed.some((s) => looksLikeAuth(s.error));

  return (
    <div className="mb-4 space-y-2">
      {failed.length > 0 && (
        <div role="alert" className="rounded-xl border border-destructive/30 bg-destructive/[0.06] p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-destructive">
            <AlertTriangle className="size-4 shrink-0" />
            {simple ? c.simpleTitle : c.title}
          </p>
          {!simple && (
            <ul className="mt-2 space-y-1">
              {failed.map((s) => (
                <li key={s.label} className="text-sm text-foreground/80">
                  <span className="font-medium">{s.label}:</span> <span dir="auto">{s.error}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-2.5 text-sm text-muted-foreground">
            {simple ? c.simpleHint : authProblem ? c.auth : c.other}
          </p>
        </div>
      )}
      {denied.length > 0 && (
        <p className="flex items-start gap-2 text-sm text-muted-foreground">
          <Lock className="mt-0.5 size-4 shrink-0" />
          <span>
            {c.denied} {denied.map((s) => s.label).join(c.join)}
          </span>
        </p>
      )}
    </div>
  );
}
