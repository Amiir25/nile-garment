import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { routes } from "@/lib/constants";
import type { Product } from "@/lib/products-data";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm transition-shadow hover:shadow-md">
      <ImagePlaceholder
        {...product.image}
        aspect="aspect-[4/3]"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />

      <div className="flex flex-1 flex-col gap-space-sm p-space-md lg:p-6">
        <div className="flex flex-col gap-space-xs">
          <h3 className="font-headline text-headline-sm font-semibold text-primary-container">
            {product.name}
          </h3>
          <p className="font-body text-body-sm leading-relaxed text-on-surface-variant">
            {product.description}
          </p>
        </div>

        <dl className="flex flex-col gap-space-sm font-body text-body-sm">
          <div className="flex items-center justify-between gap-space-md">
            <dt className="text-outline">Colors</dt>
            <dd>
              <ul className="flex items-center gap-1.5" aria-label="Available colors">
                {product.colors.map((color) => (
                  <li
                    key={color.name}
                    title={color.name}
                    className="size-5 rounded-full border border-outline-variant"
                    style={{ backgroundColor: color.hex }}
                  >
                    <span className="sr-only">{color.name}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-space-md">
            <dt className="text-outline">Sizes</dt>
            <dd className="font-medium text-primary-container">{product.sizes.join(" · ")}</dd>
          </div>
          <div className="flex items-center justify-between gap-space-md">
            <dt className="text-outline">Minimum order</dt>
            <dd className="font-medium text-primary-container">{product.minOrder} pcs</dd>
          </div>
        </dl>

        <Link
          href={`${routes.order}?product=${product.slug}`}
          className="group mt-auto inline-flex items-center gap-1 self-start pt-space-xs font-body text-label-md font-semibold text-primary-container transition-colors hover:text-secondary"
        >
          <span>Order Wholesale</span>
          <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
