"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { getDashboardOverview } from "@/features/dashboard/services/dashboard-service";
import { normalizeApiError } from "@/shared/api/error";
import { EmptyState, ErrorAlert } from "@/shared/ui/api-state";

export function DashboardOverviewPanel() {
  const [status, setStatus] = useState<"" | "Open" | "InHandoff" | "Closed">("");
  const [limit, setLimit] = useState(20);

  const overviewQuery = useQuery({
    queryKey: ["dashboard-overview", status, limit],
    queryFn: () => getDashboardOverview({ status: status || undefined, limit }),
    staleTime: 60_000,
  });

  if (overviewQuery.isPending) {
    return <section className="rounded-lg border bg-white p-4 text-sm text-slate-600">Carregando dashboard...</section>;
  }

  if (overviewQuery.error) {
    return (
      <section className="rounded-lg border bg-white p-4">
        <h2 className="text-lg font-semibold">Dashboard</h2>
        <div className="mt-3">
          <ErrorAlert error={normalizeApiError(overviewQuery.error)} />
        </div>
      </section>
    );
  }

  const overview = overviewQuery.data;
  if (!overview) {
    return (
      <section className="rounded-lg border bg-white p-4">
        <h2 className="text-lg font-semibold">Dashboard</h2>
        <div className="mt-3">
          <EmptyState message="Nenhum dado encontrado." />
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-lg border bg-white p-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Dashboard Overview</h2>
          <p className="text-sm text-slate-600">Endpoint: GET /api/v1/dashboard/overview</p>
        </div>
        <div className="flex gap-2">
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as "" | "Open" | "InHandoff" | "Closed")}
            className="rounded border px-3 py-2 text-sm"
          >
            <option value="">Todos status</option>
            <option value="Open">Open</option>
            <option value="InHandoff">InHandoff</option>
            <option value="Closed">Closed</option>
          </select>
          <input
            type="number"
            min={1}
            max={200}
            value={limit}
            onChange={(event) => setLimit(Number(event.target.value))}
            className="w-24 rounded border px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
        <MetricCard label="Conversas" value={overview.metrics.totalConversations} />
        <MetricCard label="Mensagens" value={overview.metrics.totalMessages} />
        <MetricCard label="Handoffs" value={overview.metrics.totalHandoffs} />
        <MetricCard label="Fila handoff" value={overview.metrics.pendingHandoffQueue} />
        <MetricCard label="Taxa automacao" value={`${overview.metrics.automationRate}%`} />
      </div>

      <div className="mt-4 overflow-x-auto">
        {overview.conversations.length === 0 ? (
          <EmptyState message="Sem conversas para os filtros atuais." />
        ) : (
          <table className="min-w-full border-collapse text-sm">
            <thead>
              <tr className="border-b bg-slate-50 text-left">
                <th className="px-2 py-2">ConversationId</th>
                <th className="px-2 py-2">ContactId</th>
                <th className="px-2 py-2">Status</th>
                <th className="px-2 py-2">Mode</th>
                <th className="px-2 py-2">Ultima atividade</th>
              </tr>
            </thead>
            <tbody>
              {overview.conversations.map((item) => (
                <tr key={item.conversationId} className="border-b">
                  <td className="px-2 py-2">{item.conversationId}</td>
                  <td className="px-2 py-2">{item.contactId}</td>
                  <td className="px-2 py-2">{item.status}</td>
                  <td className="px-2 py-2">{item.mode}</td>
                  <td className="px-2 py-2">{new Date(item.lastActivityAt).toLocaleString("pt-BR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

function MetricCard({ label, value }: Readonly<{ label: string; value: number | string }>) {
  return (
    <div className="rounded border bg-slate-50 p-3">
      <p className="text-xs text-slate-600">{label}</p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
    </div>
  );
}
