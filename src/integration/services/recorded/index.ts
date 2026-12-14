import { api, type Result } from "@integration/services/http/client";
import type { AuthResponse } from "@integration/services/auth";

import type * as T from "./types";

export type * from "./types";

const BASE = "/recorded";
const ADMIN = "/admin/recorded";
const id = encodeURIComponent;
const fresh = { revalidate: false as const };

// ─── Public (safe to call during a server render) ─────────

const publicGet = { requireAuth: false, revalidate: 120, tags: ["recorded-courses"] };

export const listCourses = (): Promise<Result<T.RecordedCourseCard[]>> => api.get(`${BASE}/courses`, publicGet);
export const getCourse = (slug: string): Promise<Result<T.RecordedCourseDetail>> => api.get(`${BASE}/courses/${id(slug)}`, publicGet);
export const verifyCertificate = (certificateId: string): Promise<Result<T.CertificateVerification>> =>
  api.get(`${BASE}/verify/${id(certificateId)}`, { requireAuth: false, revalidate: false });

// ─── Visitor and student (browser only) ───────────────────

/** Priced by the caller's own address, so it must be asked for from the browser. */
export const getPrices = (): Promise<Result<T.RecordedPrices>> => api.get(`${BASE}/prices`, fresh);
export const signup = (body: { name: string; email: string; password: string; whatsapp: string; courseSlug: string }): Promise<Result<AuthResponse>> =>
  api.post(`${BASE}/signup`, body);
export const join = (slug: string, whatsapp?: string): Promise<Result<{ needsPhone: boolean }>> =>
  api.post(`${BASE}/courses/${id(slug)}/join`, whatsapp ? { whatsapp } : {});
export const getLearnerCourse = (slug: string): Promise<Result<T.LearnerCourse>> => api.get(`${BASE}/courses/${id(slug)}/me`, fresh);
export const getPlayback = (lessonId: string): Promise<Result<T.Playback>> => api.post(`${BASE}/lessons/${id(lessonId)}/playback`, {});
export const saveProgress = (
  lessonId: string,
  body: { watched: { from: number; to: number }[]; position: number; duration?: number },
): Promise<Result<{ completed: boolean; position: number }>> => api.post(`${BASE}/lessons/${id(lessonId)}/progress`, body, { keepalive: true });

export const getQuiz = (quizId: string): Promise<Result<T.QuizInfo>> => api.get(`${BASE}/quizzes/${id(quizId)}`, fresh);
export const startQuiz = (quizId: string): Promise<Result<T.QuizPaper>> => api.post(`${BASE}/quizzes/${id(quizId)}/start`, {});
export const submitQuiz = (attemptId: string, answers: { questionId: string; choiceIds: string[] }[]): Promise<Result<T.QuizResult>> =>
  api.post(`${BASE}/attempts/${id(attemptId)}/submit`, { answers });

export const checkCoupon = (courseSlug: string, code: string): Promise<Result<T.CouponPreview>> => api.post(`${BASE}/coupons/check`, { courseSlug, code });
export const checkout = (body: { courseSlug: string; couponCode?: string; method?: "card" | "reference"; locale?: "en" | "ar"; phone?: string }): Promise<Result<T.RecordedOrderSummary>> =>
  api.post(`${BASE}/checkout`, body, { timeoutMs: 30_000 });
export const getOrder = (orderId: string): Promise<Result<T.RecordedOrderSummary>> => api.get(`${BASE}/orders/${id(orderId)}`, fresh);
export const myOrders = (): Promise<Result<T.RecordedOrderSummary[]>> => api.get(`${BASE}/me/orders`, fresh);
export const myCourses = (): Promise<Result<T.MyRecordedCourse[]>> => api.get(`${BASE}/me/courses`, fresh);
export const myCertificates = (): Promise<Result<T.MyCertificates>> => api.get(`${BASE}/me/certificates`, fresh);
export const claimCertificate = (slug: string, name: string): Promise<Result<T.RecordedCertificateDto>> =>
  api.post(`${BASE}/courses/${id(slug)}/certificate`, { name }, { timeoutMs: 30_000 });
export const downloadCertificate = (certificate: string, fileName: string): Promise<Result<void>> =>
  api.download(`${BASE}/certificates/${id(certificate)}/pdf`, fileName);

// ─── Admin: courses ───────────────────────────────────────

export const adminListCourses = (): Promise<Result<T.AdminCourseRow[]>> => api.get(`${ADMIN}/courses`, fresh);
export const adminGetCourse = (courseId: string): Promise<Result<T.AdminCourse>> => api.get(`${ADMIN}/courses/${id(courseId)}`, fresh);
export const adminCreateCourse = (body: Partial<T.AdminCourseFields>): Promise<Result<T.AdminCourse>> => api.post(`${ADMIN}/courses`, body);
export const adminUpdateCourse = (courseId: string, body: Partial<T.AdminCourseFields>): Promise<Result<T.AdminCourse>> =>
  api.patch(`${ADMIN}/courses/${id(courseId)}`, body);
export const adminDeleteCourse = (courseId: string): Promise<Result<unknown>> => api.delete(`${ADMIN}/courses/${id(courseId)}`);
export const adminSetPublished = (courseId: string, published: boolean): Promise<Result<unknown>> =>
  api.post(`${ADMIN}/courses/${id(courseId)}/${published ? "publish" : "unpublish"}`, {});
export const adminReorder = (courseId: string, modules: { id: string; lessonIds: string[] }[]): Promise<Result<unknown>> =>
  api.patch(`${ADMIN}/courses/${id(courseId)}/order`, { modules });

export const adminCreateModule = (courseId: string, body: { titleEn: string; titleAr?: string }): Promise<Result<unknown>> =>
  api.post(`${ADMIN}/courses/${id(courseId)}/modules`, body);
export const adminUpdateModule = (moduleId: string, body: { titleEn?: string; titleAr?: string }): Promise<Result<unknown>> =>
  api.patch(`${ADMIN}/modules/${id(moduleId)}`, body);
export const adminDeleteModule = (moduleId: string): Promise<Result<unknown>> => api.delete(`${ADMIN}/modules/${id(moduleId)}`);

type LessonInput = Partial<Pick<T.AdminLesson, "type" | "titleEn" | "titleAr" | "isFree" | "durationSec" | "vdocipherVideoId" | "quizId">>;
export const adminCreateLesson = (moduleId: string, body: LessonInput): Promise<Result<unknown>> => api.post(`${ADMIN}/modules/${id(moduleId)}/lessons`, body);
export const adminUpdateLesson = (lessonId: string, body: LessonInput): Promise<Result<unknown>> => api.patch(`${ADMIN}/lessons/${id(lessonId)}`, body);
export const adminDeleteLesson = (lessonId: string): Promise<Result<unknown>> => api.delete(`${ADMIN}/lessons/${id(lessonId)}`);
export const adminDeleteVideo = (lessonId: string): Promise<Result<unknown>> => api.delete(`${ADMIN}/lessons/${id(lessonId)}/video`);
export const adminDeleteAttachment = (lessonId: string, attachmentId: string): Promise<Result<unknown>> =>
  api.delete(`${ADMIN}/lessons/${id(lessonId)}/attachments/${id(attachmentId)}`);
/** PDFs are small; videos go through `uploadLessonVideo` for progress. */
export const adminAddAttachment = (lessonId: string, file: File, name: string): Promise<Result<unknown>> => {
  const form = new FormData();
  form.append("name", name);
  form.append("attachment", file);
  return api.post(`${ADMIN}/lessons/${id(lessonId)}/attachments`, form, { timeoutMs: 180_000 });
};

export const adminCreateQuiz = (courseId: string, body: Partial<T.AdminQuiz>): Promise<Result<T.AdminQuiz>> =>
  api.post(`${ADMIN}/courses/${id(courseId)}/quizzes`, body);
export const adminUpdateQuiz = (quizId: string, body: Partial<T.AdminQuiz>): Promise<Result<T.AdminQuiz>> => api.patch(`${ADMIN}/quizzes/${id(quizId)}`, body);
export const adminDeleteQuiz = (quizId: string): Promise<Result<unknown>> => api.delete(`${ADMIN}/quizzes/${id(quizId)}`);

// ─── Admin: sales, access, certificates ───────────────────

export const adminOrders = (params: Record<string, string | number>): Promise<Result<{ total: number; page: number; limit: number; data: T.AdminOrder[] }>> =>
  api.get(`${ADMIN}/orders`, { ...fresh, params });
export const adminRevenue = (): Promise<Result<{ currency: T.RecordedCurrency; total: number; orders: number }[]>> => api.get(`${ADMIN}/revenue`, fresh);
export const adminStats = (): Promise<Result<T.CourseStats[]>> => api.get(`${ADMIN}/stats`, fresh);
export const adminLeads = (courseId?: string): Promise<Result<T.RecordedLead[]>> =>
  api.get(`${ADMIN}/leads`, courseId ? { ...fresh, params: { courseId } } : fresh);
export const adminExportLeads = (): Promise<Result<void>> => api.download(`${ADMIN}/leads/export`, "recorded-course-leads.csv");
export const adminCoupons = (): Promise<Result<T.Coupon[]>> => api.get(`${ADMIN}/coupons`, fresh);
export const adminCreateCoupon = (body: T.CouponInput): Promise<Result<T.Coupon>> => api.post(`${ADMIN}/coupons`, body);
export const adminUpdateCoupon = (couponId: string, body: T.CouponInput): Promise<Result<T.Coupon>> => api.patch(`${ADMIN}/coupons/${id(couponId)}`, body);
export const adminDeleteCoupon = (couponId: string): Promise<Result<{ deleted: boolean }>> => api.delete(`${ADMIN}/coupons/${id(couponId)}`);
export const adminStudents = (courseId: string): Promise<Result<T.CourseStudent[]>> => api.get(`${ADMIN}/courses/${id(courseId)}/students`, fresh);
export const adminAccessLog = (): Promise<Result<T.AccessLogRow[]>> => api.get(`${ADMIN}/access/log`, fresh);
export const adminGrant = (body: { email: string; courseId: string; reason: string }): Promise<Result<unknown>> => api.post(`${ADMIN}/access/grant`, body);
export const adminRevoke = (body: { userId: string; courseId: string; reason: string }): Promise<Result<unknown>> => api.post(`${ADMIN}/access/revoke`, body);
export const adminCertificates = (): Promise<Result<T.AdminCertificate[]>> => api.get(`${ADMIN}/certificates`, fresh);
export const adminRevokeCertificate = (certificate: string, reason: string): Promise<Result<unknown>> =>
  api.post(`${ADMIN}/certificates/${id(certificate)}/revoke`, { reason });
export const adminReissueCertificate = (certificate: string, name?: string): Promise<Result<unknown>> =>
  api.post(`${ADMIN}/certificates/${id(certificate)}/reissue`, name ? { name } : {});
export const adminTemplate = (): Promise<Result<T.CertificateTemplate>> => api.get(`${ADMIN}/certificate-template`, fresh);
export const adminSaveTemplate = (fields: Partial<T.CertificateTemplate["fields"]>): Promise<Result<T.CertificateTemplate>> =>
  api.patch(`${ADMIN}/certificate-template`, fields);
export const adminSetBackground = (file: File): Promise<Result<T.CertificateTemplate>> => {
  const form = new FormData();
  form.append("certificate", file);
  return api.post(`${ADMIN}/certificate-template/background`, form, { timeoutMs: 120_000 });
};
export const adminRemoveBackground = (): Promise<Result<T.CertificateTemplate>> => api.delete(`${ADMIN}/certificate-template/background`);
export const adminPreviewCertificate = (): Promise<Result<void>> =>
  api.download(`${ADMIN}/certificate-template/preview`, "certificate-preview.pdf");
