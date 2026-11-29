import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { contactInfo } from "@/lib/contact-data";

export function LocationMap() {
  const q = encodeURIComponent(contactInfo.mapQuery);

  return (
    <section className="bg-surface-container-lowest px-margin py-space-xl lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-10">
        <div className="flex flex-col gap-space-md lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading title="Find Us" description={`${contactInfo.address}. The map shows the approximate area.`} />
          <Button asChild variant="outline" size="sm" className="self-start">
            <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
              <ExternalLink className="size-4" aria-hidden />
            </a>
          </Button>
        </div>

        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-container shadow-sm md:aspect-[16/9] lg:aspect-[21/9]">
          <iframe
            title={`Map of ${contactInfo.address}`}
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
