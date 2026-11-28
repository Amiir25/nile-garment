import Link from "next/link";
import { Layers, Mail, MapPin, Phone } from "lucide-react";
import { navItems, siteConfig } from "@/lib/constants";
import { Logo } from "../shared/logo";

export function SiteFooter() {
  return (
    <footer className="bg-primary-container py-space-xl text-on-primary">
      <div className="mx-auto max-w-[1280px] px-margin lg:px-margin-desktop">
        <div className="grid grid-cols-1 gap-space-lg pb-space-md md:grid-cols-3 md:gap-gutter-desktop md:pb-space-xl">
          <div className="flex flex-col gap-space-xs md:gap-space-md">
            <div className="inline-flex rounded-lg bg-surface-container-lowest p-3">
              <Logo asLink={false} className="h-9" />
            </div>
            <p className="max-w-sm font-body text-body-sm text-on-primary-container">
              {siteConfig.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-space-sm">
            <span className="font-body text-label-md font-semibold uppercase tracking-wider text-tertiary-fixed md:text-on-primary">
              Quick Links
            </span>
            <ul className="flex flex-wrap gap-x-space-md gap-y-space-xs md:flex-col">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="py-1 font-body text-body-sm text-on-primary-container transition-colors hover:text-on-primary"
                  >
                    {item.label === "Manufacturing"
                      ? "Manufacturing"
                      : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-space-xs font-body text-body-sm text-on-primary-container">
            <span className="mb-space-xs font-body text-label-md font-semibold uppercase tracking-wider text-tertiary-fixed md:text-on-primary">
              Contact Info
            </span>
            <p className="flex items-center gap-space-xs">
              <MapPin
                className="size-[18px] text-tertiary-fixed-dim"
                aria-hidden
              />
              {siteConfig.location}
            </p>
            <p className="flex items-center gap-space-xs">
              <Phone
                className="size-[18px] text-tertiary-fixed-dim"
                aria-hidden
              />
              {siteConfig.phone}
            </p>
            <p className="flex items-center gap-space-xs">
              <Mail
                className="size-[18px] text-tertiary-fixed-dim"
                aria-hidden
              />
              {siteConfig.email}
            </p>
          </div>
        </div>

        <div className="pt-space-md shadow-[0_-1px_0_rgba(255,255,255,0.08)] md:flex md:justify-center md:pt-space-lg">
          <p className="font-body text-label-sm text-on-primary-container md:text-center">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
