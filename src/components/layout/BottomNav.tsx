"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";
import { DASHBOARD_NAV_ITEMS } from "@/lib/nav-items";
import { useActiveSection } from "@/hooks/use-active-section";

export function BottomNav() {
  const activeId = useActiveSection(DASHBOARD_NAV_ITEMS.map((item) => item.href.slice(1)));

  return (
    <nav
      aria-label="Dashboard sections"
      className="fixed inset-x-0 bottom-0 z-40 flex items-stretch justify-around border-t border-border/60 bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg lg:hidden"
    >
      {DASHBOARD_NAV_ITEMS.map((item) => {
        const isActive = activeId === item.href.slice(1);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "flex min-w-[44px] flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-muted-foreground transition-colors",
              isActive && "text-primary"
            )}
          >
            <item.icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
