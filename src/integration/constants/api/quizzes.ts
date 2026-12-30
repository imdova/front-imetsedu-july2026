export const QUIZZES_API = {
  LIST: "/quizzes",
  CREATE: "/quizzes",
  GET_BY_ID: (id: string) => `/quizzes/${id}`,
  /** The quiz as a student sees it: questions and choices only, no answer key. */
  GET_FOR_STUDENT: (id: string) => `/quizzes/${id}/student`,
  UPDATE: (id: string) => `/quizzes/${id}`,
  DELETE: (id: string) => `/quizzes/${id}`,
  ADD_QUESTION: (id: string) => `/quizzes/${id}/questions`,
  UPDATE_QUESTION: (quizId: string, questionId: string) => `/quizzes/${quizId}/questions/${questionId}`,
  DELETE_QUESTION: (quizId: string, questionId: string) => `/quizzes/${quizId}/questions/${questionId}`,
  /** The quiz as JSON (whole record, including settings). */
  DOWNLOAD: (id: string) => `/quizzes/${id}/download`,
  /** The questions as .xlsx, in the layout UPLOAD_QUESTIONS reads back. */
  DOWNLOAD_EXCEL: (id: string) => `/quizzes/${id}/download-excel`,
  UPLOAD_QUESTIONS: (id: string) => `/quizzes/${id}/questions/upload-excel`,
  ATTEMPTS: {
    START: (id: string) => `/quizzes/${id}/attempts`,
    SAVE_ANSWERS: (id: string, attemptId: string) => `/quizzes/${id}/attempts/${attemptId}/answers`,
    SUBMIT: (id: string, attemptId: string) => `/quizzes/${id}/attempts/${attemptId}/submit`,
    MY_LATEST: (id: string) => `/quizzes/${id}/attempts/me`,
    CHECK: (id: string, attemptId: string, questionId: string) =>
      `/quizzes/${id}/attempts/${attemptId}/questions/${questionId}/check`,
  },
};

export const QUIZ_CATEGORIES_API = {
  LIST: "/quiz-categories",
  CREATE: "/quiz-categories",
  UPDATE: (id: string) => `/quiz-categories/${id}`,
  DELETE: (id: string) => `/quiz-categories/${id}`,
};
