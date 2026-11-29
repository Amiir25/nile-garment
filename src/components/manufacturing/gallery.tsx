import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { galleryImages } from "@/lib/manufacturing-data";

export function Gallery() {
  return (
    <section className="bg-surface-container-lowest px-margin py-space-xl lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-12">
        <SectionHeading title="Inside the Factory" description="A look at the people and the work behind every order." />
        <div className="grid grid-cols-2 gap-space-sm md:grid-cols-3 lg:gap-6">
          {galleryImages.map((img) => (
            <ImagePlaceholder
              key={img.label}
              {...img}
              aspect="aspect-[4/3]"
              sizes="(min-width: 768px) 33vw, 50vw"
              className="rounded-xl shadow-sm"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
