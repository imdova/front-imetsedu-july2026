import type { CourseRow } from "@/types";
import type { CourseDetailView } from "@/features/marketing/lib/course-detail/view-model";

export interface CourseDetailProps {
  course: CourseRow;
  view: CourseDetailView;
  locale: string;
  /** The "Marketing" translator of the page. */
  t: (key: string) => string;
}
