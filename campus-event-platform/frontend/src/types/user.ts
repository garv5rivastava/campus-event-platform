// The four roles from the synopsis. The backend uses the same strings.
export type UserRole = "student" | "organizer" | "admin" | "volunteer";

export const ROLE_LABELS: Record<UserRole, string> = {
  student: "Student",
  organizer: "Organizer",
  admin: "Administrator",
  volunteer: "Gate volunteer",
};
