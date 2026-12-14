"use client";

import { ExternalLink, Eye, Loader2 } from "lucide-react";

import { Link } from "@/i18n/navigation";
import * as recorded from "@/lib/dal/recorded";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ContentBuilder } from "./content-builder";
import { DetailsForm } from "./details-form";
import { QuizEditor } from "./quiz-editor";
import { useAction } from "./shared";

export function CourseBuilder({ course }: { course: recorded.AdminCourse }) {
  const { busy, run } = useAction();
  const published = course.status === "published";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={published ? "default" : "secondary"}>{course.status}</Badge>
        <Button asChild variant="outline" size="sm">
          <Link href={`/recorded-courses/learn/${course.slug}`} prefetch={false}><Eye className="size-4" /> Preview lessons</Link>
        </Button>
        {published && (
          <Button asChild variant="outline" size="sm">
            <Link href={`/recorded-courses/${course.slug}`} prefetch={false}><ExternalLink className="size-4" /> Public page</Link>
          </Button>
        )}
        <Button
          size="sm"
          variant={published ? "outline" : "default"}
          className="ms-auto"
          disabled={busy || (!published && course.publishProblems.length > 0)}
          onClick={() => void run(() => recorded.adminSetPublished(course._id, !published), published ? "Unpublished" : "Published")}
        >
          {busy && <Loader2 className="size-4 animate-spin" />}
          {published ? "Unpublish" : "Publish"}
        </Button>
      </div>

      {!published && course.publishProblems.length > 0 && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-50 p-4 text-sm dark:bg-amber-950/30">
          <p className="font-semibold">Before you can publish:</p>
          <ul className="mt-1 list-disc ps-5">
            {course.publishProblems.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      )}

      <Tabs defaultValue="details">
        <TabsList>
          <TabsTrigger value="details">Details and prices</TabsTrigger>
          <TabsTrigger value="content">Modules and lessons</TabsTrigger>
          <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
        </TabsList>
        {/* Kept mounted so an unsaved form survives a look at another tab. */}
        <TabsContent value="details" forceMount className="data-[state=inactive]:hidden"><DetailsForm course={course} /></TabsContent>
        <TabsContent value="content"><ContentBuilder course={course} /></TabsContent>
        <TabsContent value="quizzes"><QuizEditor course={course} /></TabsContent>
      </Tabs>
    </div>
  );
}
