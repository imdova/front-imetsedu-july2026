"use client";



/** Fill {{1}}, {{2}}… in a template body with params (for the composer preview). */
export function fillPreview(body: string, params: string[]): string {
  let out = body;
  params.forEach((p, i) => { out = out.split(`{{${i + 1}}}`).join(p || `{{${i + 1}}}`); });
  return out;
}
