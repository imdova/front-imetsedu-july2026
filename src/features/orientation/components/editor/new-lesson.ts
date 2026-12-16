"use client";

import { type ModuleId } from "@/features/orientation/lib/course-map";
import {
  COMPETITOR_ANALYSIS_LESSON,
  blankTask,
  competitorAnalysisTask,
  newCustomLessonId,
  type OrientationLesson,
} from "@/features/orientation/lib/sales-orientation";

export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

/** A new admin-written lesson (or task), placed in the module the admin is working in. */
export function newLesson(kind: "custom" | "task", moduleId: ModuleId, template?: "competitors" | "blank"): OrientationLesson {
  const id = newCustomLessonId();
  const base: OrientationLesson = {
    id,
    kind,
    slug: id,
    short: kind === "task" ? "مهمة جديدة" : "درس جديد",
    en: kind === "task" ? "New task" : "New lesson",
    heading: kind === "task" ? "مهمة جديدة" : "درس جديد",
    intro: "",
    body: "",
    videos: [],
    moduleId,
    type: kind === "task" ? "task" : "read",
    minutes: kind === "task" ? 30 : 5,
    isNew: false,
    titleAr: kind === "task" ? "مهمة جديدة" : "درس جديد",
    titleEn: kind === "task" ? "New task" : "New lesson",
    introEn: "",
    bodyEn: "",
    outcomeAr: "",
    outcomeEn: "",
    gateAr: "",
    gateEn: "",
    gateRequired: 0,
    takeawaysAr: [],
    takeawaysEn: [],
    lockedUntilEarlier: false,
  };
  if (kind === "custom") return base;
  if (template === "competitors") {
    return {
      ...base,
      ...COMPETITOR_ANALYSIS_LESSON,
      titleAr: "مهمة: تحليل المنافسين",
      titleEn: "Field task: competitor analysis",
      task: competitorAnalysisTask(),
    };
  }
  return { ...base, task: blankTask() };
}
