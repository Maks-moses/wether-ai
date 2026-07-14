"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** True once the component has hydrated on the client. Avoids the setState-in-effect anti-pattern for SSR-safe mount checks. */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}
