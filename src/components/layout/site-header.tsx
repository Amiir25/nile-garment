"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layers, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navItems, routes } from "@/lib/constants";
import { Logo } from "../shared/logo";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-surface-container-lowest/90 pt-safe shadow-[0_1px_8px_rgba(20,43,69,0.06)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-margin lg:h-[76px] lg:px-margin-desktop">
        {/* Brand */}
        <Logo priority/>

        {/* Desktop navigation */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-space-md lg:flex"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-space-sm py-space-xs font-body text-label-md transition-colors",
                  active
                    ? "bg-surface-container text-primary"
                    : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-space-sm lg:gap-space-md">
          <Button
            asChild
            size="sm"
            className="hidden h-10 min-[380px]:inline-flex lg:h-auto lg:px-space-lg lg:py-3"
          >
            <Link href={routes.quote}>
              <span className="lg:hidden">Quote</span>
              <span className="hidden lg:inline">
                Request a Wholesale Quote
              </span>
            </Link>
          </Button>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
            <User className="size-[18px]" aria-hidden />
          </span>
        </div>
      </div>
    </header>
  );
}
