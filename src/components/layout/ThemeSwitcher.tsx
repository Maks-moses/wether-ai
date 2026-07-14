"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { useIsClient } from "@/hooks/use-is-client";

export function ThemeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useIsClient();

  function toggleTheme() {
    const next = resolvedTheme === "dark" ? "light" : "dark";

    if (typeof document.startViewTransition === "function") {
      document.startViewTransition(() => setTheme(next));
    } else {
      setTheme(next);
    }
  }

  if (!isClient) {
    return <Button variant="ghost" size="icon" aria-label="Toggle theme" disabled className="rounded-full" />;
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggleTheme}
      className="rounded-full"
    >
      {resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}
