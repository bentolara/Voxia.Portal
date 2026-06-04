"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { ZodError } from "zod";

import { registerTemplate } from "@/features/templates/services/template-service";
import { normalizeApiError } from "@/shared/api/error";
import { useAuthStore } from "@/shared/auth/auth-store";
import { hasAnyRole } from "@/shared/auth/role-guard";
import type { ApiErrorResponse } from "@/shared/types/api";
import { ErrorAlert } from "@/shared/ui/api-state";

export function TemplateForm() {
  const user = useAuthStore((state) => state.user);
  const canEdit = user ? hasAnyRole(user.role, ["admin", "operador"]) : false;
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"Pending" | "Approved" | "Rejected">("Pending");
  const [localError, setLocalError] = useState<ApiErrorResponse | null>(null);

  const mutation = useMutation({
    mutationFn: registerTemplate,
    onError: (error) => {
      if (error instanceof ZodError) {
        setLocalError({ code: "validation_error", message: error.issues[0]?.message ?? "Payload invalido." });
        return;
      }

      setLocalError(normalizeApiError(error));
    },
    onSuccess: () => {
      setLocalError(null);
    },
  });

  if (!canEdit) {
    return (
      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-card-foreground">Templates WhatsApp</h2>
        <p className="mt-3 text-sm text-muted-foreground">Seu perfil nao possui permissao para criar templates.</p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <h2 className="text-lg font-semibold text-card-foreground">Criar Template WhatsApp</h2>
      <p className="mt-1 text-xs text-muted-foreground">Endpoint: POST /api/v1/whatsapp/templates</p>

      <form
        className="mt-4 space-y-3.5"
        onSubmit={(event) => {
          event.preventDefault();
          mutation.mutate({ name, body, status });
        }}
      >
        <Field label="Nome" value={name} setValue={setName} />
        <div>
          <label className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">Body</label>
          <textarea
            value={body}
            onChange={(event) => setBody(event.target.value)}
            className="mt-1.5 min-h-[120px] w-full rounded-xl border border-border bg-input-background px-3 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div>
          <label className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">Status</label>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as "Pending" | "Approved" | "Rejected")}
            className="mt-1.5 h-10 w-full rounded-xl border border-border bg-input-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="h-10 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutation.isPending ? "Enviando..." : "Criar template"}
        </button>
      </form>

      {localError ? <div className="mt-3"><ErrorAlert error={localError} /></div> : null}

      {mutation.isSuccess ? (
        <div className="mt-3 rounded-xl border border-emerald-300/80 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          Template {mutation.data.name} criado com status {mutation.data.status}.
        </div>
      ) : null}
    </section>
  );
}

function Field({
  label,
  value,
  setValue,
}: Readonly<{ label: string; value: string; setValue: (value: string) => void }>) {
  return (
    <div>
      <label className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</label>
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="mt-1.5 h-10 w-full rounded-xl border border-border bg-input-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}
