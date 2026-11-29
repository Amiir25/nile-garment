import { SectionHeading } from "@/components/shared/section-heading";
import { milestones } from "@/lib/about-data";

export function Journey() {
  return (
    <section className="bg-surface-container-lowest px-margin py-space-xl lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-12">
        <SectionHeading title="Our Journey" description="How we grew from a small workshop into a wholesale supplier." />
        <ol className="relative flex flex-col gap-space-lg border-l-2 border-surface-container-highest pl-space-lg lg:grid lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:border-t-2 lg:pl-0 lg:pt-8">
          {milestones.map((m) => (
            <li key={m.year} className="relative flex flex-col gap-1 lg:gap-2">
              <span
                aria-hidden
                className="absolute -left-[calc(var(--spacing-space-lg)+0.4375rem)] top-1.5 size-3 rounded-full bg-secondary ring-4 ring-surface-container-lowest lg:-top-[calc(2rem+0.4375rem)] lg:left-0"
              />
              <span className="font-headline text-headline-sm font-bold text-secondary">{m.year}</span>
              <h3 className="font-headline text-label-md font-semibold text-primary-container lg:text-body-lg">{m.title}</h3>
              <p className="font-body text-body-sm leading-relaxed text-on-surface-variant">{m.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
