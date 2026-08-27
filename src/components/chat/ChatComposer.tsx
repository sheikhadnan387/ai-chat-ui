"use client";

import {
  forwardRef,
  useImperativeHandle,
  useRef,
  type KeyboardEvent,
} from "react";
import { ArrowUp, AudioLines, Mic, Square } from "lucide-react";
import { cn, generateId } from "@/lib/utils";
import type { Attachment, ToolId } from "@/types/chat";
import { useAutoResizeTextarea } from "@/hooks/useAutoResizeTextarea";
import { AttachmentMenu } from "@/components/chat/AttachmentMenu";
import { ToolsMenu } from "@/components/chat/ToolsMenu";
import { ToolChip } from "@/components/chat/ToolChip";
import { AttachmentChip } from "@/components/chat/AttachmentChip";

export type ChatComposerHandle = {
  focus: () => void;
};

type ChatComposerProps = {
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
};

export const ChatComposer = forwardRef<ChatComposerHandle, ChatComposerProps>(
  function ChatComposer(
    {
      value,
      onChange,
      onSend,
      onStop,
      isGenerating,
      activeTool,
      onSelectTool,
      attachments,
      onAddAttachments,
      onRemoveAttachment,
    },
    ref
  ) {
    const textareaRef = useAutoResizeTextarea<HTMLTextAreaElement>(value);
    const innerRef = useRef<HTMLTextAreaElement | null>(null);

    useImperativeHandle(ref, () => ({
      focus: () => innerRef.current?.focus(),
    }));

    const canSend = value.trim().length > 0 || attachments.length > 0;

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (canSend && !isGenerating) onSend();
      }
    };

    const handleFiles = (files: FileList) => {
      const next: Attachment[] = Array.from(files).map((file) => ({
        id: generateId(),
        name: file.name,
        size: file.size,
        type: file.type,
      }));
      onAddAttachments(next);
    };

    return (
      <div className="mx-auto w-full max-w-3xl">
        <div className="rounded-3xl border border-border bg-background shadow-sm transition-shadow focus-within:shadow-md">
          {(attachments.length > 0 || activeTool) && (
            <div className="flex flex-wrap gap-1.5 px-4 pt-3">
              {activeTool && <ToolChip toolId={activeTool} onRemove={() => onSelectTool(null)} />}
              {attachments.map((a) => (
                <AttachmentChip key={a.id} attachment={a} onRemove={onRemoveAttachment} />
              ))}
            </div>
          )}

          <textarea
            ref={(node) => {
              textareaRef.current = node;
              innerRef.current = node;
            }}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything"
            rows={1}
            className="max-h-[200px] w-full resize-none bg-transparent px-4 pt-3.5 pb-2 text-[0.95rem] leading-relaxed text-foreground placeholder:text-muted-foreground outline-none"
          />

          <div className="flex items-center justify-between gap-2 px-2 pb-2">
            <div className="flex items-center gap-1.5">
              <AttachmentMenu onFilesSelected={handleFiles} />
              <ToolsMenu activeTool={activeTool} onSelectTool={onSelectTool} />
            </div>

            <div className="flex items-center gap-1">
              {isGenerating ? (
                <button
                  type="button"
                  onClick={onStop}
                  aria-label="Stop generating"
                  className="flex size-8 items-center justify-center rounded-full bg-foreground text-background hover:opacity-90"
                >
                  <Square className="size-3.5 fill-current" />
                </button>
              ) : canSend ? (
                <button
                  type="button"
                  onClick={onSend}
                  aria-label="Send message"
                  className="flex size-8 items-center justify-center rounded-full bg-foreground text-background hover:opacity-90"
                >
                  <ArrowUp className="size-4" />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    aria-label="Voice input"
                    className="flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <Mic className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Voice mode"
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full bg-foreground text-background hover:opacity-90"
                    )}
                  >
                    <AudioLines className="size-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
);
