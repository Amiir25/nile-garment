import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { images, routes } from "@/lib/constants";

export function CompanyIntro() {
  return (
    <section className="bg-tertiary-fixed px-margin py-space-xl text-on-surface lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="flex flex-col items-start gap-space-lg lg:col-span-7 lg:gap-0">
          <div className="flex flex-col gap-space-sm lg:mb-8 lg:gap-4">
            <h2 className="font-headline text-headline-lg-mobile font-semibold leading-tight tracking-tight text-primary-container lg:mb-2 lg:text-headline-lg lg:font-bold">
              Manufacturing Quality. Building Partnerships.
            </h2>
            <p className="max-w-2xl font-body text-body-md leading-relaxed text-on-tertiary-fixed-variant lg:text-on-surface">
              NILE GARMENT MANUFACTURING is an Ethiopian garment manufacturing business focused on
              producing everyday clothing for wholesale distribution. We work to provide retailers
              with quality garments and build lasting business relationships through dependable
              service.
            </p>
            <p className="max-w-2xl font-body text-body-md leading-relaxed text-on-tertiary-fixed-variant lg:text-on-surface">
              Based in Addis Ababa, we are focused on serving retailers and growing our wholesale
              distribution network.
            </p>
          </div>
          <Button asChild className="lg:px-8">
            <Link href={routes.about}>Learn About Our Company</Link>
          </Button>
        </div>

        <div className="lg:col-span-5">
          <ImagePlaceholder
            {...images.company}
            className="rounded-xl bg-tertiary-fixed-dim shadow-sm lg:bg-surface-container-high lg:shadow-md"
          />
        </div>
      </div>
    </section>
  );
}
