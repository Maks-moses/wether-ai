import { CloudSun } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
        <div className="flex items-center gap-2 font-medium text-foreground">
          <CloudSun aria-hidden="true" className="size-4" />
          Skyline
        </div>
        <p>Weather intelligence, built for clarity.</p>
      </div>
    </footer>
  );
}
