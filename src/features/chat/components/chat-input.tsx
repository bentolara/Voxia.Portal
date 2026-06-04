import { useState } from "react";

const MODELS = ["GPT-4.1", "Claude Sonnet", "Gemini 2.5"];
const AGENTS = ["Assistente Geral", "Operacional", "Analitico"];

interface ChatInputProps {
  value: string;
  isSending: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export function ChatInput({ value, isSending, onChange, onSubmit }: Readonly<ChatInputProps>) {
  const [model, setModel] = useState(MODELS[0]);
  const [agent, setAgent] = useState(AGENTS[0]);

  return (
    <div className="border-t border-border bg-background px-3 py-3 sm:px-4">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full border border-border bg-card px-3 py-1 text-muted-foreground">Contexto do chat</span>
        <label className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-muted-foreground">
          Modelo
          <select
            value={model}
            onChange={(event) => setModel(event.target.value)}
            className="bg-transparent text-foreground outline-none"
          >
            {MODELS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-muted-foreground">
          Agente
          <select
            value={agent}
            onChange={(event) => setAgent(event.target.value)}
            className="bg-transparent text-foreground outline-none"
          >
            {AGENTS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex items-end gap-2">
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              onSubmit();
            }
          }}
          rows={2}
          placeholder="Digite sua mensagem"
          className="min-h-[64px] flex-1 resize-none rounded-xl border border-border bg-input-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="button"
          onClick={onSubmit}
          disabled={isSending}
          className="h-[44px] rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSending ? "Enviando" : "Enviar"}
        </button>
      </div>
    </div>
  );
}
