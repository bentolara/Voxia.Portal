"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { useAuthStore } from "@/shared/auth/auth-store";
import type { UserRole } from "@/shared/types/auth";
import { createId } from "@/shared/utils/ids";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [name, setName] = useState("Operador");
  const [role, setRole] = useState<UserRole>("operador");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      return;
    }

    login({
      id: `usr-${createId()}`,
      name: trimmedName,
      role,
    });

    router.push("/chat");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-4 py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(3,2,19,0.08),_transparent_45%)]" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_80px_rgba(3,2,19,0.12)] lg:grid-cols-[1.05fr_0.95fr]">
          <section className="hidden border-r border-border bg-secondary/45 p-9 lg:block">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Voxia Portal</p>
            <h1 className="mt-4 max-w-sm text-3xl font-semibold leading-tight text-card-foreground">Operacao omnichannel com identidade visual unificada.</h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              Acesse o ambiente para acompanhar conversas, handoffs e templates com o novo padrao visual do produto.
            </p>
          </section>

          <section className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md">
              <h2 className="text-2xl font-semibold text-card-foreground">Acesso ao Voxia Portal</h2>
              <p className="mt-2 text-sm text-muted-foreground">Login evolutivo para habilitar RBAC no frontend.</p>

              <label className="mt-6 block text-xs font-medium uppercase tracking-wide text-muted-foreground">Nome</label>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-border bg-input-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                placeholder="Nome do operador"
              />

              <label className="mt-4 block text-xs font-medium uppercase tracking-wide text-muted-foreground">Perfil</label>
              <select
                value={role}
                onChange={(event) => setRole(event.target.value as UserRole)}
                className="mt-1.5 h-11 w-full rounded-xl border border-border bg-input-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="admin">admin</option>
                <option value="operador">operador</option>
                <option value="viewer">viewer</option>
              </select>

              <button
                type="submit"
                className="mt-6 h-11 w-full rounded-xl bg-primary px-3 text-sm font-medium text-primary-foreground"
              >
                Entrar
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
