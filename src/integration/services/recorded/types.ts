/** Shapes of the `recorded/*` and `admin/recorded/*` endpoints (self-paced courses). */

export type RecordedCurrency = "EGP" | "SAR" | "USD";

export interface RecordedInstructor {
  nameEn: string;
  nameAr: string;
  titleEn: string;
  titleAr: string;
  bioEn: string;
  bioAr: string;
  image: string;
}

export interface RecordedFaq {
  questionEn: string;
  questionAr: string;
  answerEn: string;
  answerAr: string;
}

export interface RecordedCourseInfo {
  _id: string;
  slug: string;
  titleEn: string;
  titleAr: string;
  shortDescriptionEn: string;
  shortDescriptionAr: string;
  descriptionEn: string;
  descriptionAr: string;
  thumbnailUrl: string;
  promoVideoUrl: string;
  instructor: RecordedInstructor;
  learnEn: string[];
  learnAr: string[];
  requirementsEn: string[];
  requirementsAr: string[];
  /** Missing on courses saved before these sections existed. */
  audienceEn?: string[];
  audienceAr?: string[];
  careerPathsEn?: string[];
  careerPathsAr?: string[];
  /** YouTube links of trainee feedback videos. */
  feedbackVideos?: string[];
  faqs: RecordedFaq[];
  level: "beginner" | "intermediate" | "advanced";
  language: "ar" | "en" | "both";
  totalDurationSec: number;
  seoTitleEn: string;
  seoTitleAr: string;
  seoDescriptionEn: string;
  seoDescriptionAr: string;
  publishedAt: string | null;
  updatedAt: string;
}

export interface RecordedCourseCard extends RecordedCourseInfo {
  lessonCount: number;
  freeLessonCount: number;
}

export interface CurriculumLesson {
  _id: string;
  type: "video" | "quiz";
  titleEn: string;
  titleAr: string;
  isFree: boolean;
  durationSec: number;
  attachmentCount: number;
}

export interface CurriculumModule {
  _id: string;
  titleEn: string;
  titleAr: string;
  lessons: CurriculumLesson[];
}

export interface Curriculum {
  /** The one free lesson a guest may watch without signing up. */
  firstFreeLessonId: string | null;
  lessonCount: number;
  freeLessonCount: number;
  modules: CurriculumModule[];
  finalExam: {
    _id: string;
    titleEn: string;
    titleAr: string;
    passingScore: number;
    timeLimitMinutes: number;
  } | null;
}

export interface RecordedCourseDetail extends RecordedCourseInfo {
  curriculum: Curriculum;
}

export interface RecordedQuote {
  currency: RecordedCurrency;
  price: number;
  salePrice: number | null;
  /** What is actually charged. */
  amount: number;
}

export interface RecordedPrices {
  country: string;
  currency: RecordedCurrency;
  payments: { available: boolean; methods: ("card" | "reference")[] };
  items: Record<string, RecordedQuote>;
}

export interface LearnerCourse {
  course: RecordedCourseInfo;
  curriculum: Curriculum;
  enrolled: boolean;
  isStaff: boolean;
  completedLessonIds: string[];
  positions: Record<string, number>;
  passedQuizIds: string[];
  resumeLessonId: string | null;
  progressPercent: number;
}

export interface LessonAttachment {
  _id: string;
  name: string;
  size: number;
  url: string;
}

export type Playback =
  | { type: "file"; url: string; attachments: LessonAttachment[] }
  | { type: "vdocipher"; otp: string; playbackInfo: string; attachments: LessonAttachment[] }
  | { type: "quiz"; quizId: string; attachments: LessonAttachment[] };

export interface QuizInfo {
  _id: string;
  titleEn: string;
  titleAr: string;
  questionCount: number;
  passingScore: number;
  attemptsAllowed: number;
  attemptsUsed: number;
  timeLimitMinutes: number;
  required: boolean;
  passed: boolean;
  bestScore: number | null;
}

export type QuestionType = "single" | "multiple" | "truefalse";

export interface QuizPaper {
  attemptId: string;
  titleEn: string;
  titleAr: string;
  secondsLeft: number | null;
  questions: {
    _id: string;
    type: QuestionType;
    promptEn: string;
    promptAr: string;
    choices: { _id: string; textEn: string; textAr: string }[];
  }[];
}

export interface QuizResult {
  score: number;
  passed: boolean;
  timedOut: boolean;
  passingScore: number;
  questions: {
    _id: string;
    promptEn: string;
    promptAr: string;
    correct: boolean;
    chosen: string[];
    choices: { _id: string; textEn: string; textAr: string; isCorrect: boolean }[];
    explanationEn: string;
    explanationAr: string;
  }[];
}

export type OrderStatus = "pending" | "paid" | "failed" | "expired" | "refunded";

export interface RecordedOrderSummary {
  _id: string;
  number: string;
  status: OrderStatus;
  courseId: string;
  courseSlug: string;
  courseTitle: string;
  amount: number;
  discount: number;
  currency: RecordedCurrency;
  gateway: "stripe" | "fawry" | "coupon";
  method: string;
  redirectUrl: string;
  referenceNumber: string;
  expiresAt: string | null;
  paidAt: string | null;
  createdAt: string;
}

export interface CouponPreview {
  code: string;
  currency: RecordedCurrency;
  amount: number;
  discount: number;
  total: number;
}

export interface MyRecordedCourse {
  courseId: string;
  slug: string;
  titleEn: string;
  titleAr: string;
  thumbnailUrl: string;
  enrolledAt: string;
  completedAt: string | null;
  progressPercent: number;
  resumeLessonId: string | null;
}

export interface RecordedCertificateDto {
  _id: string;
  certificateId: string;
  courseId: string;
  studentName: string;
  courseTitleEn: string;
  courseTitleAr: string;
  completedAt: string;
  issuedAt: string;
  status: "valid" | "revoked";
}

export interface MyCertificates {
  certificates: RecordedCertificateDto[];
  /** Finished courses waiting for the student to confirm their name. */
  ready: { courseSlug: string; titleEn: string; titleAr: string }[];
  suggestedName: string;
}

export interface CertificateVerification {
  certificateId: string;
  valid: boolean;
  status: "valid" | "revoked";
  studentName: string;
  courseTitleEn: string;
  courseTitleAr: string;
  completedAt: string;
  issuedAt: string;
}

// ─── Admin ────────────────────────────────────────────────

export interface AdminPrice {
  price: number;
  salePrice: number | null;
}

export interface AdminCourseFields extends Omit<RecordedCourseInfo, "_id" | "publishedAt" | "updatedAt" | "totalDurationSec"> {
  pricing: { egp: AdminPrice; sar: AdminPrice; usd: AdminPrice };
  finalExamQuizId: string | null;
  order: number;
  /** The VdoCipher folder (and account) holding this course's videos. */
  videoFolderId?: string;
  videoAccountId?: string;
}

export interface AdminLesson {
  _id: string;
  moduleId: string;
  type: "video" | "quiz";
  titleEn: string;
  titleAr: string;
  isFree: boolean;
  durationSec: number;
  vdocipherVideoId: string;
  freeVideoFile: string;
  attachments: { _id: string; name: string; size: number }[];
  quizId: string | null;
}

export interface AdminModule {
  _id: string;
  titleEn: string;
  titleAr: string;
  lessons: AdminLesson[];
}

export interface AdminQuestion {
  _id?: string;
  type: QuestionType;
  promptEn: string;
  promptAr: string;
  choices: { _id?: string; textEn: string; textAr: string; isCorrect: boolean }[];
  explanationEn: string;
  explanationAr: string;
}

export interface AdminQuiz {
  _id: string;
  titleEn: string;
  titleAr: string;
  questions: AdminQuestion[];
  passingScore: number;
  attemptsAllowed: number;
  shuffleQuestions: boolean;
  shuffleAnswers: boolean;
  timeLimitMinutes: number;
  required: boolean;
}

export interface AdminCourseRow extends AdminCourseFields {
  _id: string;
  status: "draft" | "published";
  totalDurationSec: number;
  lessonCount: number;
  studentCount: number;
}

export interface AdminCourse extends AdminCourseFields {
  _id: string;
  status: "draft" | "published";
  modules: AdminModule[];
  quizzes: AdminQuiz[];
  publishProblems: string[];
  totalDurationSec: number;
  publishedAt: string | null;
  updatedAt: string;
}

export interface AdminOrder extends Omit<RecordedOrderSummary, "courseSlug" | "redirectUrl"> {
  region: string;
  couponCode: string;
  gatewayRef?: string;
  refundedAmount: number;
  failureReason: string;
  user: { _id: string; name: string; email: string; phone: string } | null;
}

export interface Coupon {
  _id: string;
  code: string;
  type: "percent" | "fixed";
  percent: number;
  amounts: { egp: number; sar: number; usd: number };
  expiresAt: string | null;
  usageLimit: number;
  usedCount: number;
  courseIds: string[];
  active: boolean;
}

export type CouponInput = Partial<Omit<Coupon, "_id" | "usedCount">>;

export interface CourseStudent {
  user: { _id: string; name: string; email: string; phone: string } | null;
  status: "active" | "revoked";
  source: "order" | "grant";
  enrolledAt: string;
  completedAt: string | null;
}

export interface AccessLogRow {
  action: "grant" | "revoke";
  reason: string;
  admin: string;
  user: string;
  course: string;
  at: string;
}

export interface RecordedLead {
  name: string;
  email: string;
  phone: string;
  course: string;
  country: string;
  currency: string;
  enrolled: boolean;
  signedUpAt: string;
}

export interface CourseStats {
  courseId: string;
  titleEn: string;
  titleAr: string;
  slug: string;
  status: "draft" | "published";
  freeViews: number;
  signups: number;
  checkoutsStarted: number;
  paidEnrollments: number;
  students: number;
  completionRate: number;
  revenue: Partial<Record<RecordedCurrency, number>>;
}

export interface AdminCertificate extends RecordedCertificateDto {
  revokedReason: string;
  user: { name: string; email: string } | null;
}

export interface TemplateField {
  x: number;
  y: number;
  size: number;
  color: string;
}

export interface CertificateTemplate {
  backgroundFile: string;
  fields: Record<"name" | "course" | "date" | "certificateId" | "qr", TemplateField>;
}
