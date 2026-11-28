import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { processSteps } from "@/lib/constants";

export function Process() {
  return (
    <section className="bg-surface-container-lowest px-margin py-space-xl lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-16">
        <SectionHeading
          title="From Fabric to Finished Garments"
          description="Every garment passes through a focused production process."
        />

        <div className="relative pl-3 lg:pl-0">
          {/* Connector: vertical on mobile, horizontal on desktop */}
          <div
            aria-hidden
            className="absolute bottom-6 left-7 top-6 w-0.5 bg-surface-container-highest lg:hidden"
          />
          <div
            aria-hidden
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-0.5 bg-surface-container-highest lg:block"
          />

          <ol className="relative flex flex-col gap-space-lg lg:grid lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, i) => (
              <li
                key={step.title}
                className="relative z-10 flex items-start gap-space-md lg:flex-col lg:items-center lg:text-center"
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full font-headline text-label-sm font-semibold text-on-primary shadow-sm lg:mb-6 lg:size-12 lg:text-headline-sm lg:font-bold lg:ring-4 lg:ring-surface-container-lowest",
                    i % 2 === 0 ? "bg-primary-container" : "bg-secondary lg:bg-primary-container"
                  )}
                >
                  {i + 1}
                </span>
                <div className="flex min-w-0 flex-col gap-1 pt-0.5 lg:gap-2 lg:pt-0">
                  <h3 className="font-headline text-label-md font-semibold text-primary-container lg:text-headline-sm lg:font-bold">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-sm leading-relaxed text-on-surface-variant lg:max-w-xs">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
