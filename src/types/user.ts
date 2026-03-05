export type UserRole = "student" | "owner" | "admin";

export type AppUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
};
