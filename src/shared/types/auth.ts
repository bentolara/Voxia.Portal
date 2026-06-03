export type UserRole = "admin" | "operador" | "viewer";

export interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
}
