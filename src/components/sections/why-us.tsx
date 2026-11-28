import { SectionHeading } from "@/components/shared/section-heading";
import { benefits } from "@/lib/constants";

export function WhyUs() {
  return (
    <section className="bg-surface-container-low px-margin py-space-xl lg:bg-surface lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-12">
        <SectionHeading
          title="Your Wholesale Manufacturing Partner"
          description="We focus on producing everyday garments that meet the needs of wholesale retailers."
        />

        <div className="flex flex-col gap-space-md md:grid md:grid-cols-3 md:gap-8">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex items-start gap-space-md rounded-xl bg-surface-container-lowest p-space-md shadow-sm md:flex-col md:items-stretch md:gap-0 md:p-8"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary-container text-secondary md:mb-6 md:bg-surface-container">
                <Icon className="size-[26px] md:size-7" aria-hidden />
              </span>
              <div className="flex min-w-0 flex-col gap-space-xs">
                <h3 className="font-headline text-label-md font-semibold text-primary-container md:mb-1 md:text-headline-sm md:font-bold">
                  {title}
                </h3>
                <p className="font-body text-body-sm leading-relaxed text-on-surface-variant">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
