"use client";

import type { Ref } from "react";
import { ChatComposer, type ChatComposerHandle } from "@/components/chat/ChatComposer";
import { PromptSuggestions } from "@/components/chat/PromptSuggestions";
import type { Attachment, ToolId } from "@/types/chat";

type WelcomeScreenProps = {
  composerRef: Ref<ChatComposerHandle>;
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onStop: () => void;
  isGenerating: boolean;
  activeTool: ToolId | null;
  onSelectTool: (id: ToolId | null) => void;
  attachments: Attachment[];
  onAddAttachments: (attachments: Attachment[]) => void;
  onRemoveAttachment: (id: string) => void;
  onPickSuggestion: (prompt: string) => void;
};

export function WelcomeScreen({
  composerRef,
  onPickSuggestion,
  ...composerProps
}: WelcomeScreenProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 overflow-y-auto px-4 py-8">
      <h1 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">
        What can I help you with?
      </h1>
      <div className="w-full max-w-3xl">
        <ChatComposer ref={composerRef} {...composerProps} />
      </div>
      <div className="w-full max-w-2xl">
        <PromptSuggestions onPick={onPickSuggestion} />
      </div>
    </div>
  );
}
