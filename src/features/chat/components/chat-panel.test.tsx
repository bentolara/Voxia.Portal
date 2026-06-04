import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ChatPanel } from "@/features/chat/components/chat-panel";

const useChatMock = vi.fn();

vi.mock("@/features/chat/hooks/use-chat", () => ({
  useChat: () => useChatMock(),
}));

describe("ChatPanel", () => {
  beforeEach(() => {
    useChatMock.mockReset();
  });

  it("deve enviar mensagem no composer", () => {
    const submitMessage = vi.fn();

    useChatMock.mockReturnValue({
      messages: [],
      submitMessage,
      isSending: false,
      error: null,
    });

    render(<ChatPanel />);

    fireEvent.change(screen.getByPlaceholderText("Digite sua mensagem"), {
      target: { value: "teste de envio" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Enviar" }));

    expect(submitMessage).toHaveBeenCalledWith("teste de envio");
  });

  it("deve exibir estado de erro no chat", () => {
    useChatMock.mockReturnValue({
      messages: [],
      submitMessage: vi.fn(),
      isSending: false,
      error: {
        code: "integration_error",
        message: "Falha de integracao no agente.",
        correlationId: "corr-chat-test",
      },
    });

    render(<ChatPanel />);

    expect(screen.getByText("Falha de integracao no agente.")).toBeInTheDocument();
    expect(screen.getByText("Correlation: corr-chat-test")).toBeInTheDocument();
  });
});
