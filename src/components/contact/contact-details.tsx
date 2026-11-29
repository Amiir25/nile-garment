import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  type LucideIcon,
} from "lucide-react";
import { contactInfo } from "@/lib/contact-data";
import { siteConfig } from "@/lib/constants";

const actions: {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}[] = [
  {
    icon: Phone,
    label: "Call us",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`,
  },
  {
    icon: MessageCircle,
    label: "Message on WhatsApp",
    value: "Chat with our team",
    href: contactInfo.whatsappUrl,
    external: true,
  },
  {
    icon: Send,
    label: "Message on Telegram",
    value: "Chat with our team",
    href: contactInfo.telegramUrl,
    external: true,
  },
  {
    icon: Mail,
    label: "Email us",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
];

export function ContactDetails() {
  return (
    <div className="flex flex-col gap-space-md lg:gap-4">
      {actions.map(({ icon: Icon, label, value, href, external }) => (
        <a
          key={label}
          href={href}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="group flex items-center gap-space-md rounded-xl bg-surface-container-lowest p-space-md shadow-sm transition-shadow hover:shadow-md"
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary-container text-secondary lg:bg-surface-container">
            <Icon className="size-6" aria-hidden />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="font-body text-label-sm font-semibold uppercase tracking-wider text-outline">
              {label}
            </span>
            <span className="truncate font-body text-body-md font-medium text-primary-container">
              {value}
            </span>
          </span>
          <ArrowUpRight
            className="size-5 shrink-0 text-outline transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </a>
      ))}

      <div className="flex flex-col gap-space-md rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
        <div className="flex items-start gap-space-sm">
          <MapPin
            className="mt-0.5 size-5 shrink-0 text-secondary"
            aria-hidden
          />
          <div className="flex flex-col">
            <span className="font-body text-label-sm font-semibold uppercase tracking-wider text-outline">
              Address
            </span>
            <span className="font-body text-body-md font-medium text-primary-container">
              {contactInfo.address}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-space-sm">
          <Clock
            className="mt-0.5 size-5 shrink-0 text-secondary"
            aria-hidden
          />
          <div className="flex flex-1 flex-col gap-1">
            <span className="font-body text-label-sm font-semibold uppercase tracking-wider text-outline">
              Working hours
            </span>
            <dl className="flex flex-col gap-1 font-body text-body-sm">
              {contactInfo.hours.map(({ days, time }) => (
                <div key={days} className="flex justify-between gap-space-md">
                  <dt className="text-on-surface-variant">{days}</dt>
                  <dd className="font-medium text-primary-container">{time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
