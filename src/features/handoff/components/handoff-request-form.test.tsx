import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { HandoffRequestForm } from "@/features/handoff/components/handoff-request-form";

const useMutationMock = vi.fn();

vi.mock("@tanstack/react-query", () => ({
  useMutation: (...args: unknown[]) => useMutationMock(...args),
}));

describe("HandoffRequestForm", () => {
  beforeEach(() => {
    useMutationMock.mockReset();
  });

  it("deve enviar payload no submit", () => {
    const mutate = vi.fn();

    useMutationMock.mockReturnValue({
      mutate,
      isPending: false,
      isError: false,
      isSuccess: false,
      error: null,
      data: null,
    });

    render(<HandoffRequestForm />);

    const inputs = screen.getAllByRole("textbox");
    fireEvent.change(inputs[0], { target: { value: "conv-1" } });
    fireEvent.change(inputs[1], { target: { value: "5511999999999" } });
    fireEvent.change(inputs[2], { target: { value: "Cliente solicitou humano" } });

    fireEvent.click(screen.getByRole("button", { name: "Solicitar" }));

    expect(mutate).toHaveBeenCalledWith({
      conversationId: "conv-1",
      contactPhone: "5511999999999",
      reason: "Cliente solicitou humano",
    });
  });

  it("deve exibir estado de sucesso", () => {
    useMutationMock.mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
      isError: false,
      isSuccess: true,
      error: null,
      data: {
        assignmentId: "asg-1",
        userMessage: "Handoff solicitado com sucesso.",
        agentsNotified: 2,
      },
    });

    render(<HandoffRequestForm />);

    expect(screen.getByText("Handoff solicitado com sucesso.")).toBeInTheDocument();
  });
});
