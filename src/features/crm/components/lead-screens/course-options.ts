import { dal } from "@/lib/dal";

type CoursesResult = Awaited<ReturnType<typeof dal.courses.fetchCourses>>;

export const toCourseOptions = (res: CoursesResult) =>
  (res.ok ? res.data : []).map((c) => ({
    value: c.id,
    label: c.titleEn || c.titleAr || c.slug,
  }));
