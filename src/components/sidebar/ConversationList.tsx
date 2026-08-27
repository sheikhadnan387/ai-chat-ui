"use client";

import { groupByDate } from "@/lib/utils";
import type { Conversation } from "@/types/chat";
import { ConversationItem } from "@/components/sidebar/ConversationItem";

type ConversationListProps = {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onRename: (id: string, title: string) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
};

export function ConversationList({
  conversations,
  activeId,
  onSelect,
  onRename,
  onArchive,
  onDelete,
}: ConversationListProps) {
  const groups = groupByDate(conversations);

  if (conversations.length === 0) {
    return (
      <div className="px-3 py-6 text-center text-sm text-muted-foreground">
        No conversations yet
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {groups.map(({ group, items }) => (
        <div key={group} className="flex flex-col gap-0.5">
          <h3 className="px-2.5 pb-1 text-xs font-medium text-muted-foreground">{group}</h3>
          {items.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              conversation={conversation}
              active={conversation.id === activeId}
              onSelect={onSelect}
              onRename={onRename}
              onArchive={onArchive}
              onDelete={onDelete}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
