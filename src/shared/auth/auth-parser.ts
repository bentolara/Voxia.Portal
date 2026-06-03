import type { AuthUser } from "@/shared/types/auth";

export function parseAuthUser(raw: string | null | undefined): AuthUser | null {
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as AuthUser;
    if (!parsed.id || !parsed.name || !parsed.role) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function parseAuthUserFromCookieValue(raw: string | null | undefined): AuthUser | null {
  if (!raw) {
    return null;
  }

  const decoded = (() => {
    try {
      return decodeURIComponent(raw);
    } catch {
      return raw;
    }
  })();

  return parseAuthUser(decoded);
}
