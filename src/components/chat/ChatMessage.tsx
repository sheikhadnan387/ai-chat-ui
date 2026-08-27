"use client";

import type { Message, MessageFeedback } from "@/types/chat";
import { UserMessage } from "@/components/chat/UserMessage";
import { AssistantMessage } from "@/components/chat/AssistantMessage";

type ChatMessageProps = {
  message: Message;
  isThinking: boolean;
  isStreaming: boolean;
  onEditMessage: (messageId: string, newContent: string) => void;
  onRegenerate: (messageId: string) => void;
  onFeedback: (messageId: string, feedback: MessageFeedback) => void;
};

export function ChatMessage({
  message,
  isThinking,
  isStreaming,
  onEditMessage,
  onRegenerate,
  onFeedback,
}: ChatMessageProps) {
  if (message.role === "user") {
    return <UserMessage message={message} onEdit={onEditMessage} />;
  }

  return (
    <AssistantMessage
      message={message}
      isThinking={isThinking}
      isStreaming={isStreaming}
      onRegenerate={onRegenerate}
      onFeedback={onFeedback}
    />
  );
}
