import { ClipboardCheck } from "lucide-react";
import { qualityChecks } from "@/lib/manufacturing-data";

export function QualityControl() {
  return (
    <section className="bg-tertiary-fixed px-margin py-space-xl text-on-surface lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-space-sm lg:col-span-5 lg:gap-4">
          <h2 className="font-headline text-headline-md font-semibold tracking-tight text-primary-container lg:text-headline-lg lg:font-bold">
            How We Check Quality
          </h2>
          <p className="font-body text-body-md leading-relaxed text-on-tertiary-fixed-variant lg:text-on-surface">
            Quality is checked at every step, with a final inspection of each piece before packing.
            Garments that do not pass are set aside and not shipped.
          </p>
        </div>

        <ul className="grid gap-space-sm sm:grid-cols-2 lg:col-span-7 lg:gap-4">
          {qualityChecks.map((check) => (
            <li
              key={check}
              className="flex items-start gap-space-sm rounded-xl bg-surface-container-lowest p-space-md shadow-sm"
            >
              <ClipboardCheck className="mt-0.5 size-5 shrink-0 text-secondary" aria-hidden />
              <span className="font-body text-body-sm font-medium text-primary-container">{check}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
