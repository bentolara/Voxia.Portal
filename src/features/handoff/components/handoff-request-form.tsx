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
    <section className="rounded-lg border bg-white p-4">
      <h2 className="text-lg font-semibold">Solicitar Handoff</h2>
      <p className="mt-1 text-sm text-slate-600">Endpoint: POST /api/v1/handoff/request</p>

      <form
        className="mt-4 space-y-3"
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
          className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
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
        <div className="mt-3 rounded-md border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-800">
          <p>{handoffMutation.data.userMessage}</p>
          <p className="mt-1 text-xs">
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
      <label className="block text-sm font-medium">{label}</label>
      <input value={value} onChange={(event) => setValue(event.target.value)} className="mt-1 w-full rounded border px-3 py-2 text-sm" />
    </div>
  );
}
