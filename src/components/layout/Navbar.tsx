import Link from "next/link";
import { CloudSun, SearchIcon } from "lucide-react";

import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";
import { buttonVariants } from "@/components/ui/button";

interface NavbarProps {
  searchHref?: string;
}

export function Navbar({ searchHref }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center border-b border-border/60 bg-background/80 px-4 backdrop-blur-lg sm:px-6">
      <div className="flex w-full items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-heading text-base font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <CloudSun aria-hidden="true" className="size-4.5" strokeWidth={2} />
          </span>
          Skyline
        </Link>

        <div className="flex items-center gap-1.5">
          {searchHref ? (
            <Link
              href={searchHref}
              aria-label="Jump to search"
              className={buttonVariants({ variant: "ghost", size: "icon", className: "rounded-full lg:hidden" })}
            >
              <SearchIcon className="size-4" />
            </Link>
          ) : null}
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
