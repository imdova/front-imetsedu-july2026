/**
 * LMS Management mock data — the academy's online catalog: courses, curriculum
 * (modules → lessons/quizzes), assigned groups and per-course stats. Reached
 * via lib/dal/lms.ts only.
 */

export interface LmsCourse {
  id: string;
  name: string;
  image: string;
  category: string;
  categoryId: string;
  subcategory: string;
  subcategoryId: string;
  createdAt: string;
  groups: number;
  enrollment: number;
  revenue: number;
  active: boolean;
  lessons: number;
}

export interface LmsStats {
  activeCourses: number;
  totalLessons: number;
  avgCompletion: number;
}

export type CurriculumItemType = "lesson" | "quiz";
export type VideoSource = "youtube" | "vdocipher";
export interface CurriculumItem {
  id: string;
  type: CurriculumItemType;
  title: string;
  videoSource?: VideoSource;
  videoUrl?: string;
  /** Quiz id, or the populated quiz document when the backend expands it. */
  quiz?: string | { id?: string; _id?: string; titleEn?: string; titleAr?: string };
}
export interface CurriculumModule {
  id: string;
  title: string;
  items: CurriculumItem[];
}

export type AssignedGroupStatus = "upcoming" | "active" | "completed";
export interface LmsAssignedGroup {
  id: string;
  name: string;
  code: string;
  intakePeriod: string;
  studentCount: number;
  avgProgress: number;
  status: AssignedGroupStatus;
}

export interface LmsMaterial {
  id: string;
  name: string;
  category: string;
  size: string;
  uploadDate: string;
  targetGroup: string;
}

export interface LmsCourseDetail extends LmsCourse {
  totalEnrolled: number;
  modules: CurriculumModule[];
  assignedGroups: LmsAssignedGroup[];
  /** Raw assigned group ids + enrolled student ids (joined in the page). */
  assignedGroupIds: string[];
  studentIds: string[];
  materials: LmsMaterial[];
  rating: number;
  ratingCount: number;
  avgProgress: number;
  quizPassRate: number;
}

export interface LmsCategory { id: string; name: string; createdAt: string; courses: number }
export interface LmsSubcategory extends LmsCategory { parentId: string; parentName: string }

