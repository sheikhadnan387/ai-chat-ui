"use client";

import { ArrowDown } from "lucide-react";
import type { Message, MessageFeedback } from "@/types/chat";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { useScrollToBottom } from "@/hooks/useScrollToBottom";

type ChatMessagesProps = {
  messages: Message[];
  isThinking: boolean;
  isGenerating: boolean;
  generatingMessageId: string | null;
  onEditMessage: (messageId: string, newContent: string) => void;
  onRegenerate: (messageId: string) => void;
  onFeedback: (messageId: string, feedback: MessageFeedback) => void;
};

export function ChatMessages({
  messages,
  isThinking,
  isGenerating,
  generatingMessageId,
  onEditMessage,
  onRegenerate,
  onFeedback,
}: ChatMessagesProps) {
  const { containerRef, showScrollButton, scrollToBottom } = useScrollToBottom<HTMLDivElement>([
    messages.length,
    messages[messages.length - 1]?.content,
  ]);

  return (
    <div className="relative min-h-0 flex-1">
      <div ref={containerRef} className="h-full overflow-y-auto">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6">
          {messages.map((message) => {
            const isThisGenerating = generatingMessageId === message.id;
            return (
              <ChatMessage
                key={message.id}
                message={message}
                isThinking={isThisGenerating && isThinking}
                isStreaming={isThisGenerating && isGenerating}
                onEditMessage={onEditMessage}
                onRegenerate={onRegenerate}
                onFeedback={onFeedback}
              />
            );
          })}
        </div>
      </div>

      {showScrollButton && (
        <button
          type="button"
          onClick={() => scrollToBottom()}
          aria-label="Scroll to bottom"
          className="absolute bottom-4 left-1/2 flex size-9 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-md transition-transform hover:-translate-y-0.5"
        >
          <ArrowDown className="size-4" />
        </button>
      )}
    </div>
  );
}
