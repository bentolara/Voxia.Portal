import type { UserRole } from "@/shared/types/auth";

export function hasAnyRole(role: UserRole, allowedRoles: UserRole[]): boolean {
  return allowedRoles.includes(role);
}
