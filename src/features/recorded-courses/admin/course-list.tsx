"use client";

import * as React from "react";
import { Pencil, Trash2 } from "lucide-react";

import { Link } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ConfirmModal } from "@/components/ui/confirm-modal";
import { Table, useAction } from "./shared";

export function RecordedCourseList({ courses }: { courses: recorded.AdminCourseRow[] }) {
  const { busy, run } = useAction();
  const [doomed, setDoomed] = React.useState<recorded.AdminCourseRow | null>(null);

  return (
    <div className="space-y-4">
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
