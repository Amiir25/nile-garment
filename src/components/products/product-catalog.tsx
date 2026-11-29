"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { productCategories, products, type ProductCategory } from "@/lib/products-data";
import { ProductCard } from "./product-card";

export function ProductCatalog() {
  const [active, setActive] = useState<"all" | ProductCategory>("all");
  const visible = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <section className="bg-surface-container-lowest px-margin py-space-xl lg:px-8 lg:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-10">
        {/* Filter tabs – scroll sideways on small screens */}
        <div className="-mx-margin overflow-x-auto px-margin lg:mx-0 lg:px-0">
          <div role="group" aria-label="Filter products by category" className="flex w-max gap-space-sm">
            {productCategories.map(({ value, label }) => {
              const selected = active === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(value)}
                  className={cn(
                    "h-10 rounded-lg px-space-md font-body text-label-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container/40",
                    selected
                      ? "bg-primary-container font-semibold text-on-primary"
                      : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <p aria-live="polite" className="font-body text-body-sm text-outline">
          Showing {visible.length} {visible.length === 1 ? "product" : "products"}
        </p>

        <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
