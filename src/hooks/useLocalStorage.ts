"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Map<string, Set<() => void>>();

function getListeners(key: string): Set<() => void> {
  let set = listeners.get(key);
  if (!set) {
    set = new Set();
    listeners.set(key, set);
  }
  return set;
}

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeRaw(key: string, raw: string) {
  try {
    window.localStorage.setItem(key, raw);
  } catch {
    // storage full or unavailable — in-memory listeners still get notified below
  }
  getListeners(key).forEach((listener) => listener());
}

function subscribe(key: string, callback: () => void) {
  const set = getListeners(key);
  set.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === key) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    set.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function parse<T>(raw: string | null, initialValue: T): T {
  if (raw === null) return initialValue;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return initialValue;
  }
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const subscribeKey = useCallback((cb: () => void) => subscribe(key, cb), [key]);
  const getSnapshot = useCallback(() => readRaw(key), [key]);
  const getServerSnapshot = useCallback(() => null, []);

  const raw = useSyncExternalStore(subscribeKey, getSnapshot, getServerSnapshot);
  const value = parse(raw, initialValue);

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const current = parse(readRaw(key), initialValue);
      const resolved = typeof next === "function" ? (next as (prev: T) => T)(current) : next;
      writeRaw(key, JSON.stringify(resolved));
    },
    [key, initialValue]
  );

  return [value, setValue, true] as const;
}
