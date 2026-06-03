"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAuthStore } from "@/shared/auth/auth-store";
import { useSessionStore } from "@/shared/session/session-store";
import type { AuthUser } from "@/shared/types/auth";

const links = [
  { href: "/chat", label: "Chat" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/handoff", label: "Handoff" },
  { href: "/templates", label: "Templates" },
];

export function AppShell({
  children,
  initialUser,
}: Readonly<{ children: React.ReactNode; initialUser: AuthUser | null }>) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const initialized = useAuthStore((state) => state.initialized);
  const hydrateFromServer = useAuthStore((state) => state.hydrateFromServer);
  const logout = useAuthStore((state) => state.logout);
  const sessionId = useSessionStore((state) => state.sessionId);
  const currentUser = user ?? (!initialized ? initialUser : null);

  useEffect(() => {
    if (initialUser && !user) {
      hydrateFromServer(initialUser);
    }
  }, [hydrateFromServer, initialUser, user]);

  if (!currentUser) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <header className="border-b bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 p-4">
          <div>
            <h1 className="text-lg font-semibold">Voxia Portal</h1>
            <p className="text-xs text-slate-500">
              {currentUser.name} ({currentUser.role}) · Sessao {sessionId}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="rounded border px-3 py-1.5 text-sm"
          >
            Sair
          </button>
        </div>
      </header>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 p-4 md:grid-cols-[220px_1fr]">
        <nav className="rounded-lg border bg-white p-3">
          <ul className="space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block rounded px-3 py-2 text-sm ${
                    pathname === link.href ? "bg-slate-900 text-white" : "hover:bg-slate-100"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <main>{children}</main>
      </div>
    </div>
  );
}
