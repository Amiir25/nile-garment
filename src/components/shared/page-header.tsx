import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { routes } from "@/lib/constants";

export function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="bg-surface-container-low px-margin py-space-xl lg:px-8 lg:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-sm lg:gap-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 font-body text-label-sm text-outline">
          <Link href={routes.home} className="hover:text-primary-container">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span aria-current="page" className="text-on-surface-variant">
            {title}
          </span>
        </nav>
        <h1 className="font-headline text-headline-lg-mobile font-bold tracking-tight text-primary-container lg:text-headline-lg">
          {title}
        </h1>
        <p className="max-w-2xl font-body text-body-md text-on-surface-variant lg:text-body-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
