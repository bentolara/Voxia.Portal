"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

import { sendAgentInteraction } from "@/features/chat/services/chat-service";
import type { ChatMessage } from "@/features/chat/types";
import { normalizeApiError } from "@/shared/api/error";
import type { ApiErrorResponse } from "@/shared/types/api";
import { createId } from "@/shared/utils/ids";

const initialAssistantMessage: ChatMessage = {
  id: createId(),
  role: "assistant",
  content: "Ola! Sou seu assistente de Gestao Pessoal. Como posso ajudar hoje?",
  createdAt: new Date().toISOString(),
};

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([initialAssistantMessage]);
  const [error, setError] = useState<ApiErrorResponse | null>(null);

  const mutation = useMutation({
    mutationFn: sendAgentInteraction,
    onSuccess: (data) => {
      setMessages((current) => [
        ...current,
        {
          id: createId(),
          role: "assistant",
          content: data.reply,
          createdAt: data.utcTimestamp,
        },
      ]);
      setError(null);
    },
    onError: (mutationError) => {
      setError(normalizeApiError(mutationError));
    },
  });

  const submitMessage = (content: string) => {
    const trimmedContent = content.trim();
    if (!trimmedContent) {
      return;
    }

    setMessages((current) => [
      ...current,
      {
        id: createId(),
        role: "user",
        content: trimmedContent,
        createdAt: new Date().toISOString(),
      },
    ]);

    mutation.mutate(trimmedContent);
  };

  return {
    messages,
    submitMessage,
    isSending: mutation.isPending,
    error,
  };
}
