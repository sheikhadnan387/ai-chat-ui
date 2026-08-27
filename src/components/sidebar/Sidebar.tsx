"use client";

import { PanelLeft, PanelLeftClose, Search, Sparkle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Conversation } from "@/types/chat";
import { NewChatButton } from "@/components/sidebar/NewChatButton";
import { ConversationList } from "@/components/sidebar/ConversationList";
import { UserMenu } from "@/components/sidebar/UserMenu";

type SidebarProps = {
  conversations: Conversation[];
  activeId: string | null;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
  onRenameConversation: (id: string, title: string) => void;
  onArchiveConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
  onOpenShortcuts: () => void;
};

export function Sidebar({
  conversations,
  activeId,
  collapsed,
  onToggleCollapse,
  onNewChat,
  onSelectConversation,
  onRenameConversation,
  onArchiveConversation,
  onDeleteConversation,
  onOpenSearch,
  onOpenSettings,
  onOpenShortcuts,
}: SidebarProps) {
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div
        className={cn(
          "flex items-center gap-2 px-3 pt-3 pb-1",
          collapsed && "flex-col"
        )}
      >
        <div
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground",
            collapsed ? "" : ""
          )}
        >
          <Sparkle className="size-4" />
        </div>
        {!collapsed && <span className="flex-1 truncate text-sm font-semibold">AI Assistant</span>}
        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {collapsed ? <PanelLeft className="size-4" /> : <PanelLeftClose className="size-4" />}
          </button>
        )}
      </div>

      <div className="flex flex-col gap-0.5 px-2 pt-2">
        <NewChatButton onClick={onNewChat} collapsed={collapsed} />
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Search chats"
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground hover:bg-muted",
            collapsed ? "justify-center" : "w-full"
          )}
        >
          <Search className="size-4 shrink-0" />
          {!collapsed && <span>Search chats</span>}
        </button>
      </div>

      {!collapsed && (
        <div className="mt-2 flex-1 overflow-y-auto px-2 pb-2">
          <ConversationList
            conversations={conversations}
            activeId={activeId}
            onSelect={onSelectConversation}
            onRename={onRenameConversation}
            onArchive={onArchiveConversation}
            onDelete={onDeleteConversation}
          />
        </div>
      )}
      {collapsed && <div className="flex-1" />}

      <div className="border-t border-sidebar-border px-2 py-2">
        <UserMenu
          collapsed={collapsed}
          onOpenSettings={onOpenSettings}
          onOpenShortcuts={onOpenShortcuts}
        />
      </div>
    </div>
  );
}
