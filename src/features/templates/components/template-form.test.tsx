import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { TemplateForm } from "@/features/templates/components/template-form";

const useMutationMock = vi.fn();

vi.mock("@tanstack/react-query", () => ({
  useMutation: (...args: unknown[]) => useMutationMock(...args),
}));

vi.mock("@/shared/auth/auth-store", () => ({
  useAuthStore: (selector: (state: { user: { id: string; name: string; role: "admin" | "operador" | "viewer" } | null }) => unknown) =>
    selector({
      user: {
        id: "usr-test",
        name: "Teste",
        role: "operador",
      },
    }),
}));

describe("TemplateForm", () => {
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

    render(<TemplateForm />);

  const textboxes = screen.getAllByRole("textbox");
  fireEvent.change(textboxes[0], { target: { value: "BoasVindas" } });
  fireEvent.change(textboxes[1], { target: { value: "Mensagem inicial" } });
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "Pending" } });

    fireEvent.click(screen.getByRole("button", { name: "Criar template" }));

    expect(mutate).toHaveBeenCalledWith({
      name: "BoasVindas",
      body: "Mensagem inicial",
      status: "Pending",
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
        name: "BoasVindas",
        status: "Pending",
      },
    });

    render(<TemplateForm />);

    expect(screen.getByText("Template BoasVindas criado com status Pending.")).toBeInTheDocument();
  });
});
