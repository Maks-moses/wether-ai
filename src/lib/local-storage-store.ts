type Listener = () => void;

const listenersByKey = new Map<string, Set<Listener>>();

function getListeners(key: string): Set<Listener> {
  let listeners = listenersByKey.get(key);
  if (!listeners) {
    listeners = new Set();
    listenersByKey.set(key, listeners);
  }
  return listeners;
}

/** Minimal pub/sub over localStorage so useSyncExternalStore can react to same-tab writes (native 'storage' events only fire cross-tab). */
export const localStorageStore = {
  subscribe(key: string, onChange: Listener): () => void {
    const listeners = getListeners(key);
    listeners.add(onChange);

    function handleStorageEvent(event: StorageEvent) {
      if (event.key === key) onChange();
    }
    window.addEventListener("storage", handleStorageEvent);

    return () => {
      listeners.delete(onChange);
      window.removeEventListener("storage", handleStorageEvent);
    };
  },

  getSnapshot(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },

  getServerSnapshot(): null {
    return null;
  },

  setItem(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // localStorage may be unavailable (private mode, quota) — ignore, state stays in-memory for this tab.
    }
    getListeners(key).forEach((listener) => listener());
  },
};
