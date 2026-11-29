import Link from "next/link";
import { Button } from "@/components/ui/button";
import { routes } from "@/lib/constants";

export function WholesaleCta() {
  return (
    <section className="bg-surface px-margin py-space-xl lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl rounded-xl bg-primary-container px-space-lg py-space-xl text-on-primary shadow-md lg:px-16 lg:py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-space-lg text-left lg:items-center lg:text-center">
          <div className="flex flex-col gap-space-sm lg:gap-4">
            <span className="font-body text-label-sm font-semibold uppercase tracking-wider text-tertiary-fixed lg:hidden">
              Direct Wholesale Supply
            </span>
            <h2 className="font-headline text-headline-lg-mobile font-bold leading-tight tracking-tight lg:text-headline-lg">
              Looking for a Reliable Garment Supplier?
            </h2>
            <p className="font-body text-body-md leading-relaxed text-on-primary-container lg:max-w-xl">
              Discover our products and contact us to discuss your wholesale requirements.
            </p>
          </div>

          <div className="flex w-full flex-col items-stretch gap-space-md pt-space-xs lg:w-auto lg:flex-row lg:items-center lg:justify-center lg:gap-6 lg:pt-0">
            <Button asChild variant="inverse" className="lg:px-8">
              <Link href={routes.quote}>Request a Wholesale Quote</Link>
            </Button>
            <Button asChild variant="linkInverse" size="link" className="justify-center py-2">
              <Link href={routes.products}>Explore Our Products</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}