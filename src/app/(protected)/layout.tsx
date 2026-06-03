import { cookies } from "next/headers";

import { parseAuthUserFromCookieValue } from "@/shared/auth/auth-parser";
import { AppShell } from "@/shared/ui/app-shell";

export default async function ProtectedLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const authCookie = cookieStore.get("vp_auth")?.value ?? null;
  const initialUser = parseAuthUserFromCookieValue(authCookie);

  return <AppShell initialUser={initialUser}>{children}</AppShell>;
}
