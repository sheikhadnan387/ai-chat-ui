"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  MoreHorizontal,
  RotateCcw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Message, MessageFeedback } from "@/types/chat";
import { MarkdownContent } from "@/components/chat/MarkdownContent";
import { ThinkingIndicator } from "@/components/chat/ThinkingIndicator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type AssistantMessageProps = {
  message: Message;
  isThinking: boolean;
  isStreaming: boolean;
  onRegenerate: (messageId: string) => void;
  onFeedback: (messageId: string, feedback: MessageFeedback) => void;
};

export function AssistantMessage({
  message,
  isThinking,
  isStreaming,
  onRegenerate,
  onFeedback,
}: AssistantMessageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable — no-op in this UI demo
    }
  };

  const showActions = !isThinking && !isStreaming && message.content.length > 0;

  return (
    <div className="group/message flex w-full max-w-full gap-3">
      <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Sparkles className="size-3.5" />
      </div>
      <div className="min-w-0 flex-1">
        {isThinking ? (
          <ThinkingIndicator />
        ) : (
          <MarkdownContent content={message.content} />
        )}

        {showActions && (
          <div className="mt-1 flex items-center gap-1">
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy response"
              className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => onFeedback(message.id, "up")}
              aria-label="Good response"
              className={cn(
                "rounded-md p-1.5 hover:bg-muted",
                message.feedback === "up"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <ThumbsUp className={cn("size-3.5", message.feedback === "up" && "fill-current")} />
            </button>
            <button
              type="button"
              onClick={() => onFeedback(message.id, "down")}
              aria-label="Bad response"
              className={cn(
                "rounded-md p-1.5 hover:bg-muted",
                message.feedback === "down"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <ThumbsDown
                className={cn("size-3.5", message.feedback === "down" && "fill-current")}
              />
            </button>
            <button
              type="button"
              onClick={() => onRegenerate(message.id)}
              aria-label="Regenerate response"
              className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <RotateCcw className="size-3.5" />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="More actions"
                  className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <MoreHorizontal className="size-3.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>Read aloud</DropdownMenuItem>
                <DropdownMenuItem>Report an issue</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
    </div>
  );
}
