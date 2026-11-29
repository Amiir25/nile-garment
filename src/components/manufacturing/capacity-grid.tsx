import { SectionHeading } from "@/components/shared/section-heading";
import { capacity } from "@/lib/manufacturing-data";

export function CapacityGrid() {
  return (
    <section className="bg-primary-container px-margin py-space-xl text-on-primary lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-12">
        <div className="flex flex-col gap-space-xs lg:gap-3">
          <h2 className="font-headline text-headline-md font-semibold tracking-tight lg:text-headline-lg lg:font-bold">
            Capacity & Lead Times
          </h2>
          <p className="font-body text-body-sm text-on-primary-container lg:text-body-md">
            Typical figures to help you plan. Larger or custom orders are confirmed in your quote.
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {capacity.map(({ icon: Icon, value, label, note }) => (
            <div key={label} className="flex flex-col gap-space-sm rounded-xl bg-white/5 p-space-md ring-1 ring-white/10 lg:p-6">
              <Icon className="size-6 text-tertiary-fixed" aria-hidden />
              <dd className="font-headline text-headline-sm font-bold lg:text-headline-md">{value}</dd>
              <div>
                <dt className="font-body text-label-md font-semibold">{label}</dt>
                <p className="font-body text-body-sm text-on-primary-container">{note}</p>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
