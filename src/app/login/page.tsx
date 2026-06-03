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
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center p-4">
      <form onSubmit={handleSubmit} className="w-full rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Acesso ao Voxia Portal</h1>
        <p className="mt-2 text-sm text-slate-600">Login evolutivo para habilitar RBAC no frontend.</p>

        <label className="mt-4 block text-sm font-medium">Nome</label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
          placeholder="Nome do operador"
        />

        <label className="mt-4 block text-sm font-medium">Perfil</label>
        <select
          value={role}
          onChange={(event) => setRole(event.target.value as UserRole)}
          className="mt-1 w-full rounded border px-3 py-2"
        >
          <option value="admin">admin</option>
          <option value="operador">operador</option>
          <option value="viewer">viewer</option>
        </select>

        <button type="submit" className="mt-5 w-full rounded bg-slate-900 px-3 py-2 text-sm font-medium text-white">
          Entrar
        </button>
      </form>
    </main>
  );
}
