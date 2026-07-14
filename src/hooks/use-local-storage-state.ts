"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { z } from "zod";

import { localStorageStore } from "@/lib/local-storage-store";
import { useIsClient } from "@/hooks/use-is-client";

/**
 * Persists state to localStorage, validating on read so a corrupted or
 * stale payload from a previous app version never reaches the UI as `any`.
 * Backed by useSyncExternalStore so same-tab and cross-tab writes both
 * trigger a re-render without a manual effect.
 */
export function useLocalStorageState<Schema extends z.ZodType>(
  key: string,
  schema: Schema,
  fallback: z.infer<Schema>
) {
  const isHydrated = useIsClient();

  const subscribe = useCallback((onChange: () => void) => localStorageStore.subscribe(key, onChange), [key]);
  const getSnapshot = useCallback(() => localStorageStore.getSnapshot(key), [key]);

  const raw = useSyncExternalStore(subscribe, getSnapshot, localStorageStore.getServerSnapshot);

  const value = useMemo(() => parseStoredValue(raw, schema, fallback), [raw, schema, fallback]);

  const setValue = useCallback(
    (next: z.infer<Schema> | ((previous: z.infer<Schema>) => z.infer<Schema>)) => {
      const resolved = typeof next === "function" ? (next as (previous: z.infer<Schema>) => z.infer<Schema>)(value) : next;
      localStorageStore.setItem(key, JSON.stringify(resolved));
    },
    [key, value]
  );

  return { value, setValue, isHydrated };
}

function parseStoredValue<Schema extends z.ZodType>(
  raw: string | null,
  schema: Schema,
  fallback: z.infer<Schema>
): z.infer<Schema> {
  if (!raw) return fallback;

  try {
    const parsed = schema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : fallback;
  } catch {
    return fallback;
  }
}
