"use client";

import { useState } from "react";

import { useChat } from "@/features/chat/hooks/use-chat";
import { ErrorAlert } from "@/shared/ui/api-state";

export function ChatPanel() {
  const { messages, submitMessage, isSending, error } = useChat();
  const [inputValue, setInputValue] = useState("");

  return (
    <section className="rounded-lg border bg-white p-4">
      <h2 className="text-lg font-semibold">Chat com Agente</h2>
      <p className="mt-1 text-sm text-slate-600">Endpoint: POST /api/v1/agents/interactions</p>

      <div className="mt-4 max-h-[420px] space-y-2 overflow-y-auto rounded-md border bg-slate-50 p-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[85%] rounded px-3 py-2 text-sm ${
              message.role === "user" ? "ml-auto bg-slate-900 text-white" : "bg-white"
            }`}
          >
            {message.content}
          </div>
        ))}
        {isSending ? (
          <div className="max-w-[85%] rounded bg-white px-3 py-2 text-sm text-slate-600">Assistente esta digitando...</div>
        ) : null}
      </div>

      {error ? <div className="mt-3"><ErrorAlert error={error} /></div> : null}

      <form
        className="mt-3 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          submitMessage(inputValue);
          setInputValue("");
        }}
      >
        <input
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          className="flex-1 rounded border px-3 py-2 text-sm"
          placeholder="Digite sua mensagem"
        />
        <button type="submit" className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white">
          Enviar
        </button>
      </form>
    </section>
  );
}
