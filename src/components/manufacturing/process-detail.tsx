import { Check } from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { processDetails } from "@/lib/manufacturing-data";

export function ProcessDetail() {
  return (
    <section className="bg-surface-container-low px-margin py-space-xl lg:bg-surface lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-16">
        <SectionHeading
          title="How Your Garments Are Made"
          description="Four steps, each with its own checks, from raw fabric to packed cartons."
        />

        <ol className="flex flex-col gap-space-xl lg:gap-20">
          {processDetails.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col gap-space-md lg:grid lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div
                className={cn(
                  "flex flex-col gap-space-sm lg:col-span-6 lg:gap-4",
                  i % 2 === 1 && "lg:order-2"
                )}
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-primary-container font-headline text-label-sm font-semibold text-on-primary lg:size-10 lg:text-label-md">
                  {i + 1}
                </span>
                <h3 className="font-headline text-headline-sm font-semibold text-primary-container lg:text-headline-md">
                  {step.title}
                </h3>
                <p className="font-body text-body-md leading-relaxed text-on-surface-variant">
                  {step.description}
                </p>
                <ul className="flex flex-col gap-2 pt-space-xs">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 font-body text-body-sm text-on-surface">
                      <Check className="size-4 shrink-0 text-secondary" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={cn("lg:col-span-6", i % 2 === 1 && "lg:order-1")}>
                <ImagePlaceholder {...step.image} className="rounded-xl shadow-sm" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
