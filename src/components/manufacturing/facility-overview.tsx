import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { facilityFacts, facilityImage } from "@/lib/manufacturing-data";

export function FacilityOverview() {
  return (
    <section className="bg-surface-container-lowest px-margin py-space-xl lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="flex flex-col gap-space-md lg:col-span-6 lg:gap-6">
          <div className="flex flex-col gap-space-sm">
            <span className="font-body text-label-sm font-semibold uppercase tracking-wider text-secondary">
              Our Facility
            </span>
            <h2 className="font-headline text-headline-md font-semibold tracking-tight text-primary-container lg:text-headline-lg lg:font-bold">
              A focused factory in Addis Ababa
            </h2>
            <p className="font-body text-body-md leading-relaxed text-on-surface-variant">
              We are a small-to-medium garment manufacturer. That keeps our process close to the
              work: the same team cuts, sews and inspects, so we can answer questions quickly and
              keep quality consistent from one order to the next.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-space-sm lg:gap-4">
            {facilityFacts.map((fact) => (
              <div key={fact.label} className="rounded-xl bg-surface-container-low p-space-md">
                <dd className="font-headline text-headline-sm font-bold text-primary-container">
                  {fact.value}
                </dd>
                <dt className="font-body text-body-sm text-on-surface-variant">{fact.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-first lg:order-0 lg:col-span-6">
          <ImagePlaceholder {...facilityImage} className="rounded-xl shadow-sm lg:shadow-md" />
        </div>
      </div>
    </section>
  );
}
