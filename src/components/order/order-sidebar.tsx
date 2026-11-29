import { Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";
import { contactInfo } from "@/lib/contact-data";
import { orderSteps } from "@/lib/order-data";

export function OrderSidebar() {
  return (
    <div className="flex flex-col gap-space-md lg:gap-6">
      <div className="flex flex-col gap-space-md rounded-xl bg-primary-container p-space-lg text-on-primary shadow-sm">
        <h2 className="font-headline text-headline-sm font-bold">What happens next</h2>
        <ol className="flex flex-col gap-space-md">
          {orderSteps.map((step, i) => (
            <li key={step.title} className="flex gap-space-sm">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/10 font-headline text-label-sm font-semibold ring-1 ring-white/20">
                {i + 1}
              </span>
              <div className="flex flex-col">
                <span className="font-body text-label-md font-semibold">{step.title}</span>
                <span className="font-body text-body-sm text-on-primary-container">{step.description}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col gap-space-sm rounded-xl bg-surface-container-lowest p-space-lg shadow-sm">
        <h2 className="font-headline text-headline-sm font-semibold text-primary-container">Prefer to talk?</h2>
        <p className="font-body text-body-sm text-on-surface-variant">
          Call or message us and we will take your order details directly.
        </p>
        <div className="flex flex-col gap-space-sm pt-space-xs">
          <Button asChild variant="outline" size="sm">
            <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}>
              <Phone className="size-4" aria-hidden />
              {siteConfig.phone}
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href={contactInfo.telegramUrl} target="_blank" rel="noopener noreferrer">
              <Send className="size-4" aria-hidden />
              Message on Telegram
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
