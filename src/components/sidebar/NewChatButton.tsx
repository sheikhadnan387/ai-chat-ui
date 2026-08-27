"use client";

import { SquarePen } from "lucide-react";
import { cn } from "@/lib/utils";

type NewChatButtonProps = {
  onClick: () => void;
  collapsed?: boolean;
};

export function NewChatButton({ onClick, collapsed }: NewChatButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="New chat"
      className={cn(
        "group flex items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-border hover:bg-muted active:bg-muted/80",
        collapsed ? "justify-center" : "w-full"
      )}
    >
      <SquarePen className="size-4 shrink-0" />
      {!collapsed && <span>New chat</span>}
    </button>
  );
}
