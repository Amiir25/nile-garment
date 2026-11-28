import Link from "next/link";
import { Factory } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { images, routes } from "@/lib/constants";

export function Hero() {
  return (
    <section className="bg-surface-container-low px-margin py-space-xl lg:bg-surface lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Copy + CTAs */}
        <div className="flex flex-col gap-space-sm lg:col-span-6 lg:items-start lg:gap-0">
          <div className="flex items-center gap-2 lg:mb-4">
            <span className="hidden size-2 rounded-full bg-secondary lg:block" />
            <span className="font-body text-label-sm font-semibold uppercase tracking-wider text-secondary lg:tracking-widest">
              Ethiopian Garment Manufacturer
            </span>
          </div>

          <h1 className="font-headline text-headline-lg-mobile font-bold leading-tight tracking-tight text-primary-container lg:mb-6 lg:text-headline-xl">
            Quality Garments. <span className="block lg:inline">Reliable Supply.</span>
          </h1>

          <p className="mt-space-xs font-body text-body-md leading-relaxed text-on-surface-variant lg:mb-8 lg:mt-0 lg:max-w-xl lg:text-body-lg">
            Quality T-shirts and underwear, made in Ethiopia and supplied in bulk. {" "}
            <span className="hidden lg:inline">
              From fabric to finished products, we focus on consistency, quality, and reliable business
              relationships.
            </span>
          </p>

          <div className="flex w-full flex-col gap-space-sm pt-space-xs lg:flex-row lg:flex-wrap lg:gap-4 lg:pt-0">
            <Button asChild className="w-full lg:w-auto lg:px-8">
              <Link href={routes.products}>Explore Our Products</Link>
            </Button>
            <Button asChild variant="outline" className="w-full lg:w-auto lg:px-8">
              <Link href={routes.quote}>Request a Wholesale Quote</Link>
            </Button>
          </div>

          <p className="mt-space-xs flex w-full items-center justify-center gap-3 font-body text-[12px] tracking-wide text-outline lg:mt-8 lg:justify-start lg:pt-2 lg:text-label-sm lg:tracking-normal lg:text-on-surface-variant">
            <Factory className="hidden size-[18px] text-secondary lg:block" aria-hidden />
            <span>Wholesale Manufacturing</span>
            <span className="hidden size-1 rounded-full bg-outline-variant lg:inline-block" />
            <span className="lg:hidden">|</span>
            <span>Addis Ababa, Ethiopia</span>
          </p>
        </div>

        {/* Image */}
        <div className="lg:col-span-6">
          <ImagePlaceholder
            {...images.hero}
            priority
            className="rounded-xl shadow-sm lg:shadow-md"
          />
        </div>
      </div>
    </section>
  );
}
