import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { team } from "@/lib/about-data";

export function Team() {
  return (
    <section className="bg-tertiary-fixed px-margin py-space-xl lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-12">
        <SectionHeading title="The People Behind Your Order" description="The team you will work with, from the first call to delivery." />
        <div className="grid gap-space-md sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {team.map((person) => (
            <figure key={person.role} className="overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm">
              <ImagePlaceholder {...person.image} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, 100vw" />
              <figcaption className="flex flex-col p-space-md">
                <span className="font-headline text-headline-sm font-semibold text-primary-container">{person.name}</span>
                <span className="font-body text-body-sm text-on-surface-variant">{person.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
