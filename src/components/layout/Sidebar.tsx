"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";
import { DASHBOARD_NAV_ITEMS } from "@/lib/nav-items";
import { useActiveSection } from "@/hooks/use-active-section";

export function Sidebar() {
  const activeId = useActiveSection(DASHBOARD_NAV_ITEMS.map((item) => item.href.slice(1)));

  return (
    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-56 shrink-0 flex-col gap-1 overflow-y-auto border-r border-border/60 px-3 py-6 lg:flex">
      <nav aria-label="Dashboard sections" className="flex flex-col gap-1">
        {DASHBOARD_NAV_ITEMS.map((item) => {
          const isActive = activeId === item.href.slice(1);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                isActive && "bg-primary/10 text-primary hover:bg-primary/10 hover:text-primary"
              )}
            >
              <item.icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
