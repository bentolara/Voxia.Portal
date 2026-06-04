"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

import { requestHandoff } from "@/features/handoff/services/handoff-service";
import { normalizeApiError } from "@/shared/api/error";
import { ErrorAlert } from "@/shared/ui/api-state";

export function HandoffRequestForm() {
  const [conversationId, setConversationId] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [reason, setReason] = useState("");

  const handoffMutation = useMutation({
    mutationFn: requestHandoff,
  });

  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <h2 className="text-lg font-semibold text-card-foreground">Solicitar Handoff</h2>
      <p className="mt-1 text-xs text-muted-foreground">Endpoint: POST /api/v1/handoff/request</p>

      <form
        className="mt-4 space-y-3.5"
        onSubmit={(event) => {
          event.preventDefault();
          handoffMutation.mutate({ conversationId, contactPhone, reason });
        }}
      >
        <Field label="ConversationId" value={conversationId} setValue={setConversationId} />
        <Field label="Telefone do contato" value={contactPhone} setValue={setContactPhone} />
        <Field label="Motivo" value={reason} setValue={setReason} />
        <button
          type="submit"
          disabled={handoffMutation.isPending}
          className="h-10 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          {handoffMutation.isPending ? "Enviando..." : "Solicitar"}
        </button>
      </form>

      {handoffMutation.isError ? (
        <div className="mt-3">
          <ErrorAlert error={normalizeApiError(handoffMutation.error)} />
        </div>
      ) : null}

      {handoffMutation.isSuccess ? (
        <div className="mt-3 rounded-xl border border-emerald-300/80 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          <p>{handoffMutation.data.userMessage}</p>
          <p className="mt-1 text-xs text-emerald-800">
            AssignmentId: {handoffMutation.data.assignmentId} · AgentsNotified: {handoffMutation.data.agentsNotified}
          </p>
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
