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
    return (
      <section className="rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
        Carregando dashboard...
      </section>
    );
  }

  if (overviewQuery.error) {
    return (
      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-card-foreground">Dashboard</h2>
        <div className="mt-3">
          <ErrorAlert error={normalizeApiError(overviewQuery.error)} />
        </div>
      </section>
    );
  }

  const overview = overviewQuery.data;
  if (!overview) {
    return (
      <section className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-card-foreground">Dashboard</h2>
        <div className="mt-3">
          <EmptyState message="Nenhum dado encontrado." />
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-card-foreground">Dashboard Overview</h2>
          <p className="text-xs text-muted-foreground">Endpoint: GET /api/v1/dashboard/overview</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as "" | "Open" | "InHandoff" | "Closed")}
            className="h-10 rounded-xl border border-border bg-input-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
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
            className="h-10 w-24 rounded-xl border border-border bg-input-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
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

      <div className="mt-4 overflow-hidden rounded-xl border border-border">
        {overview.conversations.length === 0 ? (
          <div className="bg-card p-4">
            <EmptyState message="Sem conversas para os filtros atuais." />
          </div>
        ) : (
          <table className="min-w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/70 text-left text-muted-foreground">
                <th className="px-3 py-2.5 font-medium">ConversationId</th>
                <th className="px-3 py-2.5 font-medium">ContactId</th>
                <th className="px-3 py-2.5 font-medium">Status</th>
                <th className="px-3 py-2.5 font-medium">Mode</th>
                <th className="px-3 py-2.5 font-medium">Ultima atividade</th>
              </tr>
            </thead>
            <tbody>
              {overview.conversations.map((item) => (
                <tr key={item.conversationId} className="border-b border-border/80 bg-card last:border-b-0">
                  <td className="px-3 py-2.5 text-card-foreground">{item.conversationId}</td>
                  <td className="px-3 py-2.5 text-card-foreground">{item.contactId}</td>
                  <td className="px-3 py-2.5">
                    <span className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs text-card-foreground">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-card-foreground">{item.mode}</td>
                  <td className="px-3 py-2.5 text-muted-foreground">{new Date(item.lastActivityAt).toLocaleString("pt-BR")}</td>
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
    <div className="rounded-xl border border-border bg-secondary/50 p-3.5">
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-xl font-semibold text-card-foreground">{value}</p>
    </div>
  );
}
