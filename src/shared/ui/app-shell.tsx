"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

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
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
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

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const renderNavigation = () => (
    <ul className="space-y-1">
      {links.map((link) => {
        const isActive = pathname === link.href;

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={() => setMobileNavOpen(false)}
              className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px]">
        <aside className="hidden w-72 shrink-0 border-r border-sidebar-border bg-sidebar lg:flex lg:flex-col">
          <div className="border-b border-sidebar-border px-5 py-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Voxia</p>
            <h1 className="mt-1 text-xl font-semibold text-sidebar-foreground">Portal Operacional</h1>
          </div>
          <nav className="flex-1 px-4 py-4">{renderNavigation()}</nav>
          <div className="border-t border-sidebar-border px-4 py-4">
            <p className="text-sm font-medium text-sidebar-foreground">{currentUser.name}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {currentUser.role} · Sessao {sessionId}
            </p>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-card-foreground hover:bg-accent"
            >
              Sair
            </button>
          </div>
        </aside>

        {mobileNavOpen ? (
          <div
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
        ) : null}

        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-sidebar-border bg-sidebar px-4 py-5 transition-transform lg:hidden ${
            mobileNavOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          aria-label="Navegacao principal"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-sidebar-foreground">Menu</h2>
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              className="rounded-md border border-border bg-card px-2 py-1 text-sm"
            >
              Fechar
            </button>
          </div>
          <nav>{renderNavigation()}</nav>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-6 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-card-foreground"
          >
            Sair
          </button>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
            <div className="flex items-center justify-between gap-4 px-4 py-3 lg:px-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(true)}
                  className="rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium lg:hidden"
                >
                  Menu
                </button>
                <div>
                  <h2 className="text-base font-semibold">Voxia Portal</h2>
                  <p className="text-xs text-muted-foreground">Navegacao protegida por perfil</p>
                </div>
              </div>
              <p className="hidden text-xs text-muted-foreground sm:block">{currentUser.role}</p>
            </div>
          </header>

          <main className="flex-1 px-4 py-4 lg:px-6 lg:py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
