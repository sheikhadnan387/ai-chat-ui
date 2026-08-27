"use client";

import { useState } from "react";
import {
  Archive,
  Check,
  ChevronDown,
  Ghost,
  Menu,
  MoreHorizontal,
  Share2,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Conversation, ModelId } from "@/types/chat";
import { MODELS } from "@/lib/mockResponses";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ShareDialog } from "@/components/chat/ShareDialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type ChatHeaderProps = {
  onOpenMobileSidebar: () => void;
  selectedModel: ModelId;
  onSelectModel: (id: ModelId) => void;
  isTemporaryChat: boolean;
  onToggleTemporary: () => void;
  activeConversation: Conversation | null;
  onArchiveActive: (id: string) => void;
  onDeleteActive: (id: string) => void;
};

export function ChatHeader({
  onOpenMobileSidebar,
  selectedModel,
  onSelectModel,
  isTemporaryChat,
  onToggleTemporary,
  activeConversation,
  onArchiveActive,
  onDeleteActive,
}: ChatHeaderProps) {
  const [shareOpen, setShareOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const currentModel = MODELS.find((m) => m.id === selectedModel) ?? MODELS[0];

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border px-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-1">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open sidebar"
          className="rounded-md p-2 text-foreground hover:bg-muted md:hidden"
        >
          <Menu className="size-5" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-medium hover:bg-muted"
            >
              {currentModel.name}
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-64">
            {MODELS.map((model) => (
              <DropdownMenuItem
                key={model.id}
                onClick={() => onSelectModel(model.id)}
                className="flex items-start gap-2 py-2"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium">{model.name}</p>
                  <p className="text-xs text-muted-foreground">{model.description}</p>
                </div>
                {model.id === selectedModel && <Check className="mt-0.5 size-4 shrink-0" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {isTemporaryChat && (
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="ml-1 hidden items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
                <Ghost className="size-3.5" />
                Temporary Chat
              </span>
            </TooltipTrigger>
            <TooltipContent>This chat won&apos;t appear in history.</TooltipContent>
          </Tooltip>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              disabled={!activeConversation}
              aria-label="Share chat"
              className="rounded-md p-2 text-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
            >
              <Share2 className="size-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent>Share</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={onToggleTemporary}
              aria-label="Toggle temporary chat"
              className={cn(
                "rounded-md p-2 hover:bg-muted",
                isTemporaryChat ? "text-foreground" : "text-muted-foreground"
              )}
            >
              <Ghost className="size-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent>Temporary chat</TooltipContent>
        </Tooltip>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="More options"
              className="rounded-md p-2 text-foreground hover:bg-muted"
            >
              <MoreHorizontal className="size-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              disabled={!activeConversation}
              onClick={() => activeConversation && onArchiveActive(activeConversation.id)}
            >
              <Archive className="size-4" />
              Archive conversation
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              disabled={!activeConversation}
              onClick={() => setConfirmDeleteOpen(true)}
            >
              <Trash2 className="size-4" />
              Delete conversation
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {activeConversation && (
        <>
          <ShareDialog
            open={shareOpen}
            onOpenChange={setShareOpen}
            title={activeConversation.title}
            conversationId={activeConversation.id}
          />
          <AlertDialog open={confirmDeleteOpen} onOpenChange={setConfirmDeleteOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete chat?</AlertDialogTitle>
                <AlertDialogDescription>
                  &ldquo;{activeConversation.title}&rdquo; will be permanently removed from your
                  history.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={() => onDeleteActive(activeConversation.id)}
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </header>
  );
}
