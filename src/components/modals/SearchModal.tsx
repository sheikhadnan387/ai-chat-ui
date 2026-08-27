"use client";

import { MessageSquare, SquarePen } from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import type { Conversation } from "@/types/chat";

type SearchModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  conversations: Conversation[];
  onSelect: (id: string) => void;
  onNewChat: () => void;
};

export function SearchModal({
  open,
  onOpenChange,
  conversations,
  onSelect,
  onNewChat,
}: SearchModalProps) {
  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search chats"
      description="Search your conversation history"
    >
      <Command>
        <CommandInput placeholder="Search chats..." />
        <CommandList>
          <CommandEmpty>No conversations found.</CommandEmpty>
          <CommandGroup heading="Actions">
            <CommandItem
              onSelect={() => {
                onNewChat();
                onOpenChange(false);
              }}
            >
              <SquarePen className="size-4" />
              New chat
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Chats">
            {conversations.map((conversation) => (
              <CommandItem
                key={conversation.id}
                value={conversation.title}
                onSelect={() => {
                  onSelect(conversation.id);
                  onOpenChange(false);
                }}
              >
                <MessageSquare className="size-4" />
                {conversation.title}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
