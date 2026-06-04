import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { DashboardOverviewPanel } from "@/features/dashboard/components/dashboard-overview-panel";

const useQueryMock = vi.fn();

vi.mock("@tanstack/react-query", () => ({
  useQuery: (...args: unknown[]) => useQueryMock(...args),
}));

describe("DashboardOverviewPanel", () => {
  beforeEach(() => {
    useQueryMock.mockReset();
  });

  it("deve exibir estado de carregamento", () => {
    useQueryMock.mockReturnValue({
      isPending: true,
      error: null,
      data: undefined,
    });

    render(<DashboardOverviewPanel />);

    expect(screen.getByText("Carregando dashboard...")).toBeInTheDocument();
  });

  it("deve exibir estado vazio quando nao ha conversas", () => {
    useQueryMock.mockReturnValue({
      isPending: false,
      error: null,
      data: {
        metrics: {
          totalConversations: 0,
          totalMessages: 0,
          totalHandoffs: 0,
          pendingHandoffQueue: 0,
          automationRate: 0,
        },
        conversations: [],
      },
    });

    render(<DashboardOverviewPanel />);

    expect(screen.getByText("Sem conversas para os filtros atuais.")).toBeInTheDocument();
  });
});
