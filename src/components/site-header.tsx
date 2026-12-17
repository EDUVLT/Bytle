"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MODES } from "@/lib/game/modes";
import { cn } from "@/lib/utils";
import { BytleLogo } from "./brand/brand-mark";

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2.5">
        <Link
          href="/"
          aria-label="Bytle, inicio"
          className="tap inline-flex items-center"
        >
          <BytleLogo />
        </Link>
        <nav aria-label="Modos de juego" className="-mx-1 flex overflow-x-auto">
          {MODES.map((m) => {
            const href = `/${m.slug}`;
            const active = pathname === href;
            return (
              <Link
                key={m.slug}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "tap inline-flex items-center rounded-md px-2 py-1 text-sm whitespace-nowrap text-muted-foreground hover:text-foreground",
                  active && "bg-muted font-medium text-foreground",
                )}
              >
                {m.title}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
