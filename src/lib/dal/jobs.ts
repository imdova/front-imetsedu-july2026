/**
 * The public job-application endpoints. Kept out of the `dal` barrel: only the
 * job pages use it.
 */
import { api } from "@integration/lib/api-client";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://main-api.imetsedu.com";

/** LIVE: whether the API is still taking applications. Unknown means yes. */
export async function fetchJobIsOpen(slug: string): Promise<boolean> {
  const res = await api.get<{ isOpen?: boolean }>(`job-applications/jobs/${slug}`, {
    requireAuth: false,
    revalidate: 60,
  });
  return !(res.ok && res.data?.isOpen === false);
}

/** LIVE: counts, anonymously, someone stopped at step 1. */
export async function countStopped(slug: string, answers: Record<string, string>): Promise<void> {
  await api.post(`job-applications/jobs/${slug}/stopped`, answers, { requireAuth: false });
}

export type SubmitResult =
  | { ok: true; applicationId: string }
  | {
      ok: false;
      /** 0 when the request never got an answer. */
      status: number;
      code?: string;
      reason?: string;
      fields?: Record<string, string>;
    };

/** LIVE: sends the application. XMLHttpRequest, because fetch reports no upload progress. */
export function submitApplication(
  slug: string,
  form: FormData,
  onProgress: (percent: number) => void,
): Promise<SubmitResult> {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_BASE}/job-applications/jobs/${slug}`);
    xhr.timeout = 180_000;
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      let body: Record<string, unknown> = {};
      try {
        body = JSON.parse(xhr.responseText) as Record<string, unknown>;
      } catch {
        // A proxy error page: the status says enough.
      }
      if (xhr.status >= 200 && xhr.status < 300 && typeof body.applicationId === "string") {
        resolve({ ok: true, applicationId: body.applicationId });
      } else {
        resolve({
          ok: false,
          status: xhr.status,
          code: body.code as string | undefined,
          reason: body.reason as string | undefined,
          fields: body.fields as Record<string, string> | undefined,
        });
      }
    };
    xhr.onerror = xhr.ontimeout = xhr.onabort = () => resolve({ ok: false, status: 0 });
    xhr.send(form);
  });
}
