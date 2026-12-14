/** Kept out of the client components so the server page can read it. */
export const COURSE_TABS = ["overview", "curriculum", "quizzes", "videos", "students"] as const;
export type CourseTab = (typeof COURSE_TABS)[number];
