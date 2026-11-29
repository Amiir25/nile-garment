import { SectionHeading } from "@/components/shared/section-heading";
import { values } from "@/lib/about-data";

export function Values() {
  return (
    <section className="bg-surface-container-low px-margin py-space-xl lg:bg-surface lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-12">
        <SectionHeading title="What We Stand For" description="Four principles that guide how we work with our team and our customers." />
        <div className="grid gap-space-md sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {values.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col gap-space-sm rounded-xl bg-surface-container-lowest p-space-md shadow-sm lg:p-6">
              <span className="flex size-12 items-center justify-center rounded-lg bg-secondary-container text-secondary lg:bg-surface-container">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="font-headline text-headline-sm font-semibold text-primary-container">{title}</h3>
              <p className="font-body text-body-sm leading-relaxed text-on-surface-variant">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
