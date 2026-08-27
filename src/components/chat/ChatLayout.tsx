"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { Attachment } from "@/types/chat";
import { useChat } from "@/hooks/useChat";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { ChatMessages } from "@/components/chat/ChatMessages";
import { ChatComposer, type ChatComposerHandle } from "@/components/chat/ChatComposer";
import { WelcomeScreen } from "@/components/chat/WelcomeScreen";
import { SearchModal } from "@/components/modals/SearchModal";
import { SettingsModal } from "@/components/modals/SettingsModal";
import { KeyboardShortcutsModal } from "@/components/modals/KeyboardShortcutsModal";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export function ChatLayout() {
  const {
    conversations,
    activeConversationId,
    activeConversation,
    messages,
    isTemporaryChat,
    isGenerating,
    isThinking,
    generatingMessageId,
    selectedModel,
    activeTool,
    sidebarCollapsed,
    newChat,
    selectConversation,
    sendMessage,
    stopGenerating,
    regenerateMessage,
    editMessage,
    deleteConversation,
    renameConversation,
    archiveConversation,
    setFeedback,
    toggleTemporaryChat,
    setSelectedModel,
    setActiveTool,
    setSidebarCollapsed,
  } = useChat();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  const [draft, setDraft] = useState("");
  const [pendingAttachments, setPendingAttachments] = useState<Attachment[]>([]);
  const composerRef = useRef<ChatComposerHandle>(null);

  const handleNewChat = useCallback(() => {
    newChat();
    setDraft("");
    setPendingAttachments([]);
    setMobileSidebarOpen(false);
  }, [newChat]);

  const handleSelectConversation = useCallback(
    (id: string) => {
      selectConversation(id);
      setMobileSidebarOpen(false);
    },
    [selectConversation]
  );

  const handleSend = useCallback(() => {
    if (!draft.trim() && pendingAttachments.length === 0) return;
    sendMessage(draft, pendingAttachments.length ? pendingAttachments : undefined);
    setDraft("");
    setPendingAttachments([]);
  }, [draft, pendingAttachments, sendMessage]);

  const handlePickSuggestion = useCallback((prompt: string) => {
    setDraft(prompt);
    requestAnimationFrame(() => composerRef.current?.focus());
  }, []);

  const handleAddAttachments = useCallback((next: Attachment[]) => {
    setPendingAttachments((prev) => [...prev, ...next]);
  }, []);

  const handleRemoveAttachment = useCallback((id: string) => {
    setPendingAttachments((prev) => prev.filter((a) => a.id !== id));
  }, []);

  useKeyboardShortcuts({
    onSearch: () => setSearchOpen(true),
    onNewChat: handleNewChat,
    onShowShortcuts: () => setShortcutsOpen(true),
    onEscape: () => {
      if (searchOpen) setSearchOpen(false);
      else if (settingsOpen) setSettingsOpen(false);
      else if (shortcutsOpen) setShortcutsOpen(false);
      else if (mobileSidebarOpen) setMobileSidebarOpen(false);
    },
  });

  const composerSharedProps = {
    value: draft,
    onChange: setDraft,
    onSend: handleSend,
    onStop: stopGenerating,
    isGenerating,
    activeTool,
    onSelectTool: setActiveTool,
    attachments: pendingAttachments,
    onAddAttachments: handleAddAttachments,
    onRemoveAttachment: handleRemoveAttachment,
  };

  const isEmpty = messages.length === 0;

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
      <div
        className={cn(
          "hidden shrink-0 border-r border-border transition-[width] duration-200 md:block",
          sidebarCollapsed ? "w-[68px]" : "w-[272px]"
        )}
      >
        <Sidebar
          conversations={conversations}
          activeId={activeConversationId}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
          onNewChat={handleNewChat}
          onSelectConversation={handleSelectConversation}
          onRenameConversation={renameConversation}
          onArchiveConversation={archiveConversation}
          onDeleteConversation={deleteConversation}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenShortcuts={() => setShortcutsOpen(true)}
        />
      </div>

      <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
        <SheetContent side="left" className="w-[280px] p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>
          <Sidebar
            conversations={conversations}
            activeId={activeConversationId}
            onNewChat={handleNewChat}
            onSelectConversation={handleSelectConversation}
            onRenameConversation={renameConversation}
            onArchiveConversation={archiveConversation}
            onDeleteConversation={deleteConversation}
            onOpenSearch={() => {
              setMobileSidebarOpen(false);
              setSearchOpen(true);
            }}
            onOpenSettings={() => {
              setMobileSidebarOpen(false);
              setSettingsOpen(true);
            }}
            onOpenShortcuts={() => {
              setMobileSidebarOpen(false);
              setShortcutsOpen(true);
            }}
          />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          selectedModel={selectedModel}
          onSelectModel={setSelectedModel}
          isTemporaryChat={isTemporaryChat}
          onToggleTemporary={toggleTemporaryChat}
          activeConversation={activeConversation}
          onArchiveActive={archiveConversation}
          onDeleteActive={deleteConversation}
        />

        {isEmpty ? (
          <WelcomeScreen composerRef={composerRef} onPickSuggestion={handlePickSuggestion} {...composerSharedProps} />
        ) : (
          <>
            <ChatMessages
              messages={messages}
              isThinking={isThinking}
              isGenerating={isGenerating}
              generatingMessageId={generatingMessageId}
              onEditMessage={editMessage}
              onRegenerate={regenerateMessage}
              onFeedback={setFeedback}
            />
            <div className="shrink-0 border-t border-border/60 bg-background px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-6">
              <ChatComposer ref={composerRef} {...composerSharedProps} />
              <p className="mx-auto mt-2 max-w-3xl text-center text-xs text-muted-foreground">
                AI Assistant can make mistakes. This is a UI demo — no real model is generating
                responses.
              </p>
            </div>
          </>
        )}
      </div>

      <SearchModal
        open={searchOpen}
        onOpenChange={setSearchOpen}
        conversations={conversations}
        onSelect={handleSelectConversation}
        onNewChat={handleNewChat}
      />
      <SettingsModal open={settingsOpen} onOpenChange={setSettingsOpen} />
      <KeyboardShortcutsModal open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
    </div>
  );
}
