"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  Attachment,
  Conversation,
  Message,
  MessageFeedback,
  ModelId,
  ToolId,
} from "@/types/chat";
import { generateId } from "@/lib/utils";
import { generateTitle, getMockResponse, getRegeneratedResponse } from "@/lib/mockResponses";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { seedConversations } from "@/lib/seedConversations";

type Scope = { type: "conv"; id: string } | { type: "temp" };

const THINKING_DELAY_MS = 650;
const WORD_INTERVAL_MS = 28;

type ChatContextValue = {
  conversations: Conversation[];
  activeConversationId: string | null;
  activeConversation: Conversation | null;
  messages: Message[];
  isTemporaryChat: boolean;
  isGenerating: boolean;
  isThinking: boolean;
  generatingMessageId: string | null;
  selectedModel: ModelId;
  activeTool: ToolId | null;
  sidebarCollapsed: boolean;
  hydrated: boolean;

  newChat: () => void;
  selectConversation: (id: string) => void;
  sendMessage: (content: string, attachments?: Attachment[]) => void;
  stopGenerating: () => void;
  regenerateMessage: (messageId: string) => void;
  editMessage: (messageId: string, newContent: string) => void;
  deleteConversation: (id: string) => void;
  deleteAllConversations: () => void;
  renameConversation: (id: string, title: string) => void;
  archiveConversation: (id: string) => void;
  setFeedback: (messageId: string, feedback: MessageFeedback) => void;
  toggleTemporaryChat: () => void;
  setSelectedModel: (id: ModelId) => void;
  setActiveTool: (id: ToolId | null) => void;
  setSidebarCollapsed: (value: boolean | ((prev: boolean) => boolean)) => void;
};

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations, convHydrated] = useLocalStorage<Conversation[]>(
    "aichat:conversations",
    []
  );
  const [activeConversationId, setActiveConversationId] = useLocalStorage<string | null>(
    "aichat:activeConversationId",
    null
  );
  const [selectedModel, setSelectedModel] = useLocalStorage<ModelId>(
    "aichat:selectedModel",
    "smart"
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage<boolean>(
    "aichat:sidebarCollapsed",
    false
  );
  const [, setHasSeeded] = useLocalStorage<boolean>("aichat:hasSeeded", false);

  const [tempMessages, setTempMessages] = useState<Message[]>([]);
  const [isTemporaryChat, setIsTemporaryChat] = useState(false);
  const [activeTool, setActiveTool] = useState<ToolId | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [generatingMessageId, setGeneratingMessageId] = useState<string | null>(null);

  const cancelledRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seedCheckedRef = useRef(false);

  // Read localStorage directly (once, on mount) rather than via the
  // useSyncExternalStore-backed hook values above: those can still reflect
  // the server snapshot for one extra render during hydration, which would
  // make this check see stale "empty" state and reseed on every reload.
  useEffect(() => {
    if (seedCheckedRef.current) return;
    seedCheckedRef.current = true;

    const alreadySeeded = window.localStorage.getItem("aichat:hasSeeded") === "true";
    if (alreadySeeded) return;

    setHasSeeded(true);
    const rawConversations = window.localStorage.getItem("aichat:conversations");
    const hasExistingConversations =
      rawConversations !== null && JSON.parse(rawConversations).length > 0;
    if (!hasExistingConversations) {
      setConversations(seedConversations());
    }
  }, [setConversations, setHasSeeded]);

  const visibleConversations = useMemo(
    () =>
      [...conversations]
        .filter((c) => !c.archived)
        .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)),
    [conversations]
  );

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConversationId) ?? null,
    [conversations, activeConversationId]
  );

  const messages = useMemo(
    () => (isTemporaryChat ? tempMessages : activeConversation?.messages ?? []),
    [isTemporaryChat, tempMessages, activeConversation]
  );

  const updateMessages = useCallback(
    (scope: Scope, updater: (msgs: Message[]) => Message[]) => {
      if (scope.type === "temp") {
        setTempMessages((prev) => updater(prev));
        return;
      }
      setConversations((prev) =>
        prev.map((c) =>
          c.id === scope.id
            ? { ...c, messages: updater(c.messages), updatedAt: new Date().toISOString() }
            : c
        )
      );
    },
    [setConversations]
  );

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const finalize = useCallback(() => {
    clearTimer();
    setIsGenerating(false);
    setIsThinking(false);
    setGeneratingMessageId(null);
  }, [clearTimer]);

  const streamIntoMessage = useCallback(
    (scope: Scope, assistantMessageId: string, fullText: string) => {
      const words = fullText.split(/(\s+)/);
      let index = 0;

      const tick = () => {
        if (cancelledRef.current) {
          finalize();
          return;
        }
        index += 1;
        const partial = words.slice(0, index).join("");
        updateMessages(scope, (msgs) =>
          msgs.map((m) => (m.id === assistantMessageId ? { ...m, content: partial } : m))
        );
        if (index >= words.length) {
          finalize();
          return;
        }
        timerRef.current = setTimeout(tick, WORD_INTERVAL_MS);
      };

      tick();
    },
    [finalize, updateMessages]
  );

  const generateAssistantReply = useCallback(
    (scope: Scope, assistantMessageId: string, userContent: string, variantSeed = 0) => {
      cancelledRef.current = false;
      setIsGenerating(true);
      setIsThinking(true);
      setGeneratingMessageId(assistantMessageId);

      timerRef.current = setTimeout(() => {
        if (cancelledRef.current) {
          finalize();
          return;
        }
        setIsThinking(false);
        const response = getMockResponse(userContent, variantSeed);
        streamIntoMessage(scope, assistantMessageId, response);
      }, THINKING_DELAY_MS);
    },
    [finalize, streamIntoMessage]
  );

  const newChat = useCallback(() => {
    clearTimer();
    cancelledRef.current = true;
    finalize();
    setActiveConversationId(null);
    setIsTemporaryChat(false);
    setTempMessages([]);
    setActiveTool(null);
  }, [clearTimer, finalize, setActiveConversationId]);

  const selectConversation = useCallback(
    (id: string) => {
      cancelledRef.current = true;
      finalize();
      setIsTemporaryChat(false);
      setActiveConversationId(id);
    },
    [finalize, setActiveConversationId]
  );

  const sendMessage = useCallback(
    (content: string, attachments?: Attachment[]) => {
      const trimmed = content.trim();
      if (!trimmed) return;

      const userMessage: Message = {
        id: generateId(),
        role: "user",
        content: trimmed,
        createdAt: new Date().toISOString(),
        attachments,
      };
      const assistantMessage: Message = {
        id: generateId(),
        role: "assistant",
        content: "",
        createdAt: new Date().toISOString(),
      };

      if (isTemporaryChat) {
        setTempMessages((prev) => [...prev, userMessage, assistantMessage]);
        generateAssistantReply({ type: "temp" }, assistantMessage.id, trimmed);
        return;
      }

      let convId = activeConversationId;
      const isNewConversation = !convId || !conversations.some((c) => c.id === convId);

      if (isNewConversation) {
        convId = generateId();
        const now = new Date().toISOString();
        const newConv: Conversation = {
          id: convId,
          title: generateTitle(trimmed),
          createdAt: now,
          updatedAt: now,
          messages: [userMessage, assistantMessage],
        };
        setConversations((prev) => [newConv, ...prev]);
        setActiveConversationId(convId);
      } else {
        setConversations((prev) =>
          prev.map((c) =>
            c.id === convId
              ? {
                  ...c,
                  messages: [...c.messages, userMessage, assistantMessage],
                  updatedAt: new Date().toISOString(),
                }
              : c
          )
        );
      }

      generateAssistantReply({ type: "conv", id: convId! }, assistantMessage.id, trimmed);
    },
    [
      activeConversationId,
      conversations,
      generateAssistantReply,
      isTemporaryChat,
      setActiveConversationId,
      setConversations,
    ]
  );

  const stopGenerating = useCallback(() => {
    cancelledRef.current = true;
    clearTimer();
    finalize();
  }, [clearTimer, finalize]);

  const regenerateMessage = useCallback(
    (messageId: string) => {
      const scope: Scope = isTemporaryChat
        ? { type: "temp" }
        : { type: "conv", id: activeConversationId ?? "" };
      const currentMessages = messages;
      const index = currentMessages.findIndex((m) => m.id === messageId);
      if (index <= 0) return;
      const target = currentMessages[index];
      if (target.role !== "assistant") return;
      const userMsg = [...currentMessages.slice(0, index)].reverse().find((m) => m.role === "user");
      if (!userMsg) return;

      updateMessages(scope, (msgs) =>
        msgs.map((m) => (m.id === messageId ? { ...m, content: "", feedback: null } : m))
      );

      let seed = 1;
      for (let i = 0; i < target.content.length; i++) seed += target.content.charCodeAt(i);
      cancelledRef.current = false;
      setIsGenerating(true);
      setIsThinking(true);
      setGeneratingMessageId(messageId);
      timerRef.current = setTimeout(() => {
        if (cancelledRef.current) {
          finalize();
          return;
        }
        setIsThinking(false);
        const response = getRegeneratedResponse(userMsg.content, target.content || "seed" + seed);
        streamIntoMessage(scope, messageId, response);
      }, THINKING_DELAY_MS);
    },
    [activeConversationId, finalize, isTemporaryChat, messages, streamIntoMessage, updateMessages]
  );

  const editMessage = useCallback(
    (messageId: string, newContent: string) => {
      const trimmed = newContent.trim();
      if (!trimmed) return;
      const scope: Scope = isTemporaryChat
        ? { type: "temp" }
        : { type: "conv", id: activeConversationId ?? "" };
      const currentMessages = messages;
      const index = currentMessages.findIndex((m) => m.id === messageId);
      if (index === -1) return;

      const assistantMessage: Message = {
        id: generateId(),
        role: "assistant",
        content: "",
        createdAt: new Date().toISOString(),
      };

      updateMessages(scope, (msgs) => [
        ...msgs.slice(0, index),
        { ...msgs[index], content: trimmed },
        assistantMessage,
      ]);

      generateAssistantReply(scope, assistantMessage.id, trimmed);
    },
    [activeConversationId, generateAssistantReply, isTemporaryChat, messages, updateMessages]
  );

  const deleteConversation = useCallback(
    (id: string) => {
      setConversations((prev) => prev.filter((c) => c.id !== id));
      setActiveConversationId((prev) => (prev === id ? null : prev));
    },
    [setActiveConversationId, setConversations]
  );

  const deleteAllConversations = useCallback(() => {
    setConversations([]);
    setActiveConversationId(null);
  }, [setActiveConversationId, setConversations]);

  const renameConversation = useCallback(
    (id: string, title: string) => {
      const trimmed = title.trim();
      if (!trimmed) return;
      setConversations((prev) =>
        prev.map((c) => (c.id === id ? { ...c, title: trimmed } : c))
      );
    },
    [setConversations]
  );

  const archiveConversation = useCallback(
    (id: string) => {
      setConversations((prev) =>
        prev.map((c) => (c.id === id ? { ...c, archived: true } : c))
      );
      setActiveConversationId((prev) => (prev === id ? null : prev));
    },
    [setActiveConversationId, setConversations]
  );

  const setFeedback = useCallback(
    (messageId: string, feedback: MessageFeedback) => {
      const scope: Scope = isTemporaryChat
        ? { type: "temp" }
        : { type: "conv", id: activeConversationId ?? "" };
      updateMessages(scope, (msgs) =>
        msgs.map((m) =>
          m.id === messageId ? { ...m, feedback: m.feedback === feedback ? null : feedback } : m
        )
      );
    },
    [activeConversationId, isTemporaryChat, updateMessages]
  );

  const toggleTemporaryChat = useCallback(() => {
    cancelledRef.current = true;
    finalize();
    setIsTemporaryChat((prev) => !prev);
    setTempMessages([]);
    setActiveConversationId(null);
  }, [finalize, setActiveConversationId]);

  const value: ChatContextValue = {
    conversations: visibleConversations,
    activeConversationId: isTemporaryChat ? null : activeConversationId,
    activeConversation: isTemporaryChat ? null : activeConversation,
    messages,
    isTemporaryChat,
    isGenerating,
    isThinking,
    generatingMessageId,
    selectedModel,
    activeTool,
    sidebarCollapsed,
    hydrated: convHydrated,

    newChat,
    selectConversation,
    sendMessage,
    stopGenerating,
    regenerateMessage,
    editMessage,
    deleteConversation,
    deleteAllConversations,
    renameConversation,
    archiveConversation,
    setFeedback,
    toggleTemporaryChat,
    setSelectedModel,
    setActiveTool,
    setSidebarCollapsed,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used within a ChatProvider");
  return ctx;
}
