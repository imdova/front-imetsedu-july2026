"use client";

import * as React from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";

import { Link, useRouter } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, Table, useAction } from "./shared";

export function RecordedCourseList({ courses }: { courses: recorded.AdminCourseRow[] }) {
  const router = useRouter();
  const { busy, run } = useAction();
  const [doomed, setDoomed] = React.useState<recorded.AdminCourseRow | null>(null);

  async function create(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const titleEn = String(data.get("titleEn") ?? "").trim();
    const titleAr = String(data.get("titleAr") ?? "").trim();
    const slug = String(data.get("slug") ?? "").trim();
    const created = await run(() => recorded.adminCreateCourse({ titleEn, titleAr, ...(slug ? { slug } : {}) }), "Course created as a draft");
    if (created) router.push(`/admin/recorded-courses/${created._id}`);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Dialog>
          <DialogTrigger asChild><Button><Plus className="size-4" /> New course</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New recorded course</DialogTitle>
              <DialogDescription>It starts as a draft. Nothing is public until you publish it.</DialogDescription>
            </DialogHeader>
            <form onSubmit={create} className="space-y-3">
              <Field label="Title (English)"><Input name="titleEn" required minLength={2} /></Field>
              <Field label="Title (Arabic)"><Input name="titleAr" dir="rtl" /></Field>
              <Field label="Slug" hint="Part of the address. Left empty, it is made from the English title.">
                <Input name="slug" dir="ltr" pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="cphq-self-paced" />
              </Field>
              <Button type="submit" className="w-full" disabled={busy}>
                {busy && <Loader2 className="size-4 animate-spin" />} Create
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Table head={["Course", "Status", "Lessons", "Students", "EGP / SAR / USD", ""]} empty={courses.length === 0}>
        {courses.map((c) => (
          <tr key={c._id}>
            <td>
              <Link href={`/admin/recorded-courses/${c._id}`} className="font-medium hover:underline">{c.titleEn}</Link>
              <p className="text-xs text-muted-foreground">/recorded-courses/{c.slug}</p>
            </td>
            <td><Badge variant={c.status === "published" ? "default" : "secondary"}>{c.status}</Badge></td>
            <td className="tabular-nums">{c.lessonCount}</td>
            <td className="tabular-nums">{c.studentCount}</td>
            <td className="tabular-nums whitespace-nowrap">
              {[c.pricing?.egp, c.pricing?.sar, c.pricing?.usd].map((p) => p?.salePrice || p?.price || "—").join(" / ")}
            </td>
            <td>
              <div className="flex justify-end gap-1">
                <Button asChild size="icon" variant="ghost" aria-label={`Edit ${c.titleEn}`}>
                  <Link href={`/admin/recorded-courses/${c._id}`}><Pencil className="size-4" /></Link>
                </Button>
                <Button size="icon" variant="ghost" aria-label={`Delete ${c.titleEn}`} onClick={() => setDoomed(c)}>
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      <ConfirmModal
        isOpen={!!doomed}
        onClose={() => setDoomed(null)}
        title="Delete this course?"
        description={`"${doomed?.titleEn}" with its lessons, quizzes and uploaded videos. This cannot be undone.`}
        confirmText="Delete"
        loading={busy}
        onConfirm={async () => {
          if (doomed) await run(() => recorded.adminDeleteCourse(doomed._id), "Course deleted");
          setDoomed(null);
        }}
      />
    </div>
  );
}
