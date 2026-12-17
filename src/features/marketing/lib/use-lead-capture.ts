"use client";

import * as React from "react";
import { toast } from "sonner";

import { dal } from "@/lib/dal/public";
import type { CaptureLeadInput } from "@/lib/dal/landing";
import { fbLeadContext, fireBrowserLead } from "@/lib/meta-events";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const digitsOnly = (s: string) => s.replace(/\D/g, "");

/**
 * The capture + tracking pipeline shared by the landing-page lead forms.
 *
 * - on mount: records a page view for `path` (best-effort)
 * - `submit`: posts the lead to the public funnel with the Meta browser context,
 *   and on success records the conversion click and fires the browser-side Meta
 *   Lead event with the SAME event id, so Meta de-duplicates it against the
 *   server-side Conversions API event
 * - failures surface as a toast with the server's message
 *
 * Each form still owns its own fields, validation, copy and what happens next.
 *
 * `holdOnSuccess` keeps `submitting` true after a success, for a form that
 * navigates away and must not let the button be pressed twice meanwhile.
 */
export function useLeadCapture(path: string) {
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    dal.landing.trackLanding(path, "view").catch(() => {});
  }, [path]);

  const submit = React.useCallback(
    async (
      fields: Omit<CaptureLeadInput, "path" | "fbp" | "fbc" | "eventId" | "eventSourceUrl">,
      contentName: string,
      opts?: { holdOnSuccess?: boolean },
    ): Promise<boolean> => {
      setSubmitting(true);
      const fb = fbLeadContext();
      const res = await dal.landing.captureLead({ ...fields, path, ...fb });
      if (res.ok) {
        dal.landing.trackLanding(path, "click").catch(() => {});
        fireBrowserLead(fb.eventId, { content_name: contentName });
        if (!opts?.holdOnSuccess) setSubmitting(false);
        return true;
      }
      setSubmitting(false);
      toast.error(res.error);
      return false;
    },
    [path],
  );

  return { submitting, submit };
}
