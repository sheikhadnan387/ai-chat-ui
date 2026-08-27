"use client";

import { useEffect } from "react";

type ShortcutHandlers = {
  onSearch?: () => void;
  onNewChat?: () => void;
  onEscape?: () => void;
  onShowShortcuts?: () => void;
};

export function useKeyboardShortcuts({
  onSearch,
  onNewChat,
  onEscape,
  onShowShortcuts,
}: ShortcutHandlers) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const isMod = e.metaKey || e.ctrlKey;

      if (isMod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onSearch?.();
        return;
      }

      if (isMod && e.shiftKey && e.key.toLowerCase() === "o") {
        e.preventDefault();
        onNewChat?.();
        return;
      }

      if (isMod && e.key === "/") {
        e.preventDefault();
        onShowShortcuts?.();
        return;
      }

      if (e.key === "Escape") {
        onEscape?.();
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onSearch, onNewChat, onEscape, onShowShortcuts]);
}
