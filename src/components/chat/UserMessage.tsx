"use client";

import { useState } from "react";
import { Check, Copy, Pencil } from "lucide-react";
import type { Message } from "@/types/chat";
import { Button } from "@/components/ui/button";
import { AttachmentChip } from "@/components/chat/AttachmentChip";

type UserMessageProps = {
  message: Message;
  onEdit: (messageId: string, newContent: string) => void;
};

export function UserMessage({ message, onEdit }: UserMessageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(message.content);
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

  const commitEdit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== message.content) {
      onEdit(message.id, trimmed);
    }
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="ml-auto flex w-full max-w-[85%] flex-col gap-2 sm:max-w-[75%]">
        <textarea
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              commitEdit();
            }
            if (e.key === "Escape") {
              setDraft(message.content);
              setIsEditing(false);
            }
          }}
          rows={3}
          className="w-full resize-none rounded-2xl border border-ring bg-background px-4 py-2.5 text-sm outline-none ring-2 ring-ring/30"
        />
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setDraft(message.content);
              setIsEditing(false);
            }}
          >
            Cancel
          </Button>
          <Button size="sm" onClick={commitEdit}>
            Save
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="group/message ml-auto flex w-fit max-w-[85%] flex-col items-end gap-1.5 sm:max-w-[75%]">
      {message.attachments && message.attachments.length > 0 && (
        <div className="flex flex-wrap justify-end gap-1.5">
          {message.attachments.map((a) => (
            <AttachmentChip key={a.id} attachment={a} />
          ))}
        </div>
      )}
      <div className="rounded-2xl bg-muted px-4 py-2.5 text-[0.925rem] leading-relaxed whitespace-pre-wrap break-words">
        {message.content}
      </div>
      <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover/message:opacity-100">
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy message"
          className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          aria-label="Edit message"
          className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <Pencil className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
