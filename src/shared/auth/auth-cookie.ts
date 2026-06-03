import type { AuthUser } from "@/shared/types/auth";
import { parseAuthUser, parseAuthUserFromCookieValue } from "@/shared/auth/auth-parser";

const cookieKey = "vp_auth";
const localStorageKey = "vp_auth";

function readAuthFromCookie(): AuthUser | null {
  if (typeof document === "undefined") {
    return null;
  }

  const cookie = document.cookie
    .split(";")
    .map((chunk) => chunk.trim())
    .find((chunk) => chunk.startsWith(`${cookieKey}=`));

  if (!cookie) {
    return null;
  }

  const rawCookieValue = cookie.slice(cookieKey.length + 1);
  return parseAuthUserFromCookieValue(rawCookieValue);
}

export function readPersistedAuth(): AuthUser | null {
  if (typeof window === "undefined") {
    return null;
  }

  const fromStorage = parseAuthUser(window.localStorage.getItem(localStorageKey));
  if (fromStorage) {
    return fromStorage;
  }

  return readAuthFromCookie();
}

export function persistAuth(user: AuthUser): void {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return;
  }

  const serialized = JSON.stringify(user);
  document.cookie = `${cookieKey}=${encodeURIComponent(serialized)}; Path=/; Max-Age=86400; SameSite=Lax`;
  window.localStorage.setItem(localStorageKey, serialized);
}

export function clearAuthPersistence(): void {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return;
  }

  document.cookie = `${cookieKey}=; Path=/; Max-Age=0; SameSite=Lax`;
  window.localStorage.removeItem(localStorageKey);
}

export const authCookieKey = cookieKey;
