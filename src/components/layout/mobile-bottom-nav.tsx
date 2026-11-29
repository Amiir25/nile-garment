"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/constants";

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-50 bg-surface-container-lowest/90 pb-safe shadow-[0_-2px_12px_rgba(0,0,0,0.05)] backdrop-blur-xl lg:hidden"
    >
      <div className="flex h-16 items-center justify-around px-space-sm">
        {navItems.map(({ href, mobileLabel, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-11 min-w-14 flex-col items-center justify-center gap-1 transition-colors",
                active
                  ? "font-semibold text-primary-container bg-surface-container"
                  : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              <Icon className="size-[22px]" aria-hidden />
              <span className="font-body text-[11px]">{mobileLabel}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
