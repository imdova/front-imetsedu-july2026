/**
 * Maps a backend course-registration row (`GET /courses/registrations`) to the
 * UI `Registration` shape. Pure + client-safe. (Backend rows are derived from
 * group enrolments; field names are best-effort per the data dictionary.)
 */

/** A derived course-registration row — only the fields the mapper reads. */
export interface RawRegistration {
  _id?: string;
  id?: string;
  studentId?: string;
  studentName?: string;
  student?: { fullName?: string };
  fullName?: string;
  courseTitle?: string;
  course?: { titleEn?: string };
  courseName?: string;
  groupId?: string;
  groupTitle?: string;
  group?: { title?: string };
  groupName?: string;
  groupStatus?: string;
  status?: string;
  isCompleted?: boolean;
  totalFee?: number;
  paidAmount?: number;
  paid?: number;
  progress?: number;
  registeredAt?: string;
  createdAt?: string;
}

