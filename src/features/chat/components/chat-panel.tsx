"use client";

import { useState } from "react";

import { ChatInput } from "@/features/chat/components/chat-input";
import { ChatMessage } from "@/features/chat/components/chat-message";
import { useChat } from "@/features/chat/hooks/use-chat";
import { EmptyState, ErrorAlert } from "@/shared/ui/api-state";

export function ChatPanel() {
  const { messages, submitMessage, isSending, error } = useChat();
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = () => {
    submitMessage(inputValue);
    setInputValue("");
  };

  return (
    <section className="flex min-h-[calc(100vh-11rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <header className="border-b border-border px-4 py-3 sm:px-5">
        <h2 className="text-base font-semibold text-card-foreground sm:text-lg">Chat com Agente</h2>
        <p className="mt-1 text-xs text-muted-foreground">Endpoint: POST /api/v1/agents/interactions</p>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto bg-secondary/45 px-3 py-4 sm:px-5">
        {messages.length === 0 ? <EmptyState message="Sem mensagens para exibir." /> : null}

        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}

        {isSending ? (
          <article className="flex justify-start">
            <div className="rounded-2xl rounded-bl-md border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
              Assistente esta digitando...
            </div>
          </article>
        ) : null}
      </div>

      {error ? (
        <div className="border-t border-border px-3 py-3 sm:px-4">
          <ErrorAlert error={error} />
        </div>
      ) : null}

      <ChatInput value={inputValue} isSending={isSending} onChange={setInputValue} onSubmit={handleSubmit} />
    </section>
  );
}
