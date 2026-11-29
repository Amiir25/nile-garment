import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { faqs } from "@/lib/contact-data";

export function Faq() {
  return (
    <section className="bg-tertiary-fixed px-margin py-space-xl lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-3xl flex-col gap-space-lg lg:gap-10">
        <SectionHeading title="Before You Contact Us" description="Quick answers to the questions retailers ask most." />
        <div className="flex flex-col gap-space-sm">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group rounded-xl bg-surface-container-lowest shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-space-md p-space-md font-headline text-label-md font-semibold text-primary-container lg:text-body-md [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown className="size-5 shrink-0 text-outline transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="px-space-md pb-space-md font-body text-body-sm leading-relaxed text-on-surface-variant">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
