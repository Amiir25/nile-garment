import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { storyImage } from "@/lib/about-data";

export function OurStory() {
  return (
    <section className="bg-surface-container-lowest px-margin py-space-xl lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="flex flex-col gap-space-sm lg:col-span-6 lg:gap-4">
          <span className="font-body text-label-sm font-semibold uppercase tracking-wider text-secondary">
            Our Story
          </span>
          <h2 className="font-headline text-headline-md font-semibold tracking-tight text-primary-container lg:text-headline-lg lg:font-bold">
            Made in Addis Ababa, built on trust
          </h2>
          <p className="font-body text-body-md leading-relaxed text-on-surface-variant">
            We started as a small workshop with a simple goal: make everyday clothing that retailers
            can rely on. Over the years we have grown our team and our range, but the approach is
            the same. Make it well, deliver it on time and be straight with our customers.
          </p>
          <p className="font-body text-body-md leading-relaxed text-on-surface-variant">
            Today we supply men's underwear, T-shirts and other garments to shops in Addis Ababa and
            beyond, and we are growing our wholesale network one partnership at a time.
          </p>
        </div>

        <div className="order-first lg:order-0 lg:col-span-6">
          <ImagePlaceholder {...storyImage} className="rounded-xl shadow-sm lg:shadow-md" />
        </div>
      </div>
    </section>
  );
}
