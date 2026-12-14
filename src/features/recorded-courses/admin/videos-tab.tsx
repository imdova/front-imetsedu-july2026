"use client";

import { Film, Pencil, PlayCircle } from "lucide-react";

import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { missing } from "./content-builder";
import { clock } from "./lesson-panel";
import { Table } from "./shared";
import { SectionCard } from "./ui";

export function VideosTab({ course, onOpen }: { course: recorded.AdminCourse; onOpen: (lessonId: string) => void }) {
  const rows = course.modules.flatMap((m) => m.lessons.filter((l) => l.type === "video").map((l) => ({ ...l, module: m.titleEn })));
  const ready = rows.filter((l) => !missing(l)).length;

  return (
    <SectionCard icon={Film} title="Videos" description={`${ready} of ${rows.length} lessons have a video.`}>
      <Table head={["Lesson", "Module", "Source", "Length", "Status", ""]} empty={rows.length === 0}>
        {rows.map((l) => (
          <tr key={l._id}>
            <td>
              <span className="inline-flex items-center gap-2 font-medium"><PlayCircle className="size-4 shrink-0 text-primary" /> {l.titleEn}</span>
            </td>
            <td className="text-muted-foreground">{l.module}</td>
            <td className="whitespace-nowrap">{l.isFree ? "Free (our server)" : "VdoCipher"}</td>
            <td className="tabular-nums">{clock(l.durationSec) || "—"}</td>
            <td><Badge variant={missing(l) ? "destructive" : "secondary"}>{missing(l) ? "No video" : "Ready"}</Badge></td>
            <td className="text-end">
              <Button type="button" variant="ghost" size="icon" aria-label={`Edit ${l.titleEn}`} onClick={() => onOpen(l._id)}><Pencil className="size-4" /></Button>
            </td>
          </tr>
        ))}
      </Table>
    </SectionCard>
  );
}
