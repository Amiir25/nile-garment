import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { products } from "@/lib/constants";

export function ProductCategories() {
  return (
    <section className="bg-surface-container-lowest px-margin py-space-xl lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-12">
        <SectionHeading
          title="Products We Manufacture"
          description="Explore our range of everyday garments manufactured for wholesale distribution."
        />

        <div className="flex flex-col gap-space-md md:grid md:grid-cols-3 md:gap-8">
          {products.map((product) => (
            <article
              key={product.title}
              className="flex flex-col overflow-hidden rounded-xl bg-surface-container-low shadow-sm transition-shadow md:bg-surface md:hover:shadow-md"
            >
              <ImagePlaceholder
                {...product.image}
                aspect="aspect-[16/10] md:aspect-[4/3]"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <div className="flex flex-1 flex-col gap-space-xs p-space-md md:p-6">
                <h3 className="font-headline text-headline-sm font-semibold text-primary-container md:mb-2 md:font-bold">
                  {product.title}
                </h3>
                <p className="flex-1 font-body text-body-sm leading-relaxed text-on-surface-variant md:mb-4">
                  {product.description}
                </p>
                <Link
                  href={product.href}
                  className="group inline-flex items-center gap-1 self-start pt-space-xs font-body text-label-md font-medium text-primary-container transition-colors hover:text-secondary md:pt-0 md:font-semibold"
                >
                  <span>View Products</span>
                  <ArrowRight
                    className="size-[18px] transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
