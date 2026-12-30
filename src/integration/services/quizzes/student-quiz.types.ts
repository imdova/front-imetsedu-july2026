export interface QuizQuestion {
  id: string;
  type: "multiple_choice";
  question: string;
  options: string[];
  optionIds: string[];
  points?: number;
}

/**
 * The server's answer for one question. The student's quiz no longer carries the answer
 * key, so the right choice and the explanation arrive here: per question in study mode
 * (`checkAnswer`), and for every question once the attempt is submitted (`review`).
 */
export interface QuestionFeedback {
  questionId: string;
  isCorrect: boolean;
  correctChoiceIds: string[];
  explanation: string;
}

export interface QuizAttemptData {
  quizId: string;
  courseId: string;
  title: string;
  orientationTitle?: string;
  moduleLabel?: string;
  orientationDescription?: string;
  feedbackTitle?: string;
  totalQuestions: number;
  timeLimitMinutes: number;
  passingPct?: number;
  numberOfAttempts?: number;
  difficultyLevel?: string;
  questions: QuizQuestion[];
}
