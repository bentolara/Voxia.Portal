import type { ChatMessage as ChatMessageModel } from "@/features/chat/types";

function formatTime(iso: string) {
  const date = new Date(iso);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

export function ChatMessage({ message }: Readonly<{ message: ChatMessageModel }>) {
  const isUser = message.role === "user";
  const time = formatTime(message.createdAt);

  return (
    <article className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[90%] rounded-2xl px-4 py-3 sm:max-w-[80%] ${
          isUser
            ? "rounded-br-md bg-primary text-primary-foreground"
            : "rounded-bl-md border border-border bg-card text-card-foreground"
        }`}
      >
        <p className="whitespace-pre-wrap text-sm leading-6">{message.content}</p>
        {time ? (
          <p className={`mt-2 text-[11px] ${isUser ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{time}</p>
        ) : null}
      </div>
    </article>
  );
}
