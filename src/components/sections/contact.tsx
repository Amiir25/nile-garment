import { Briefcase, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { siteConfig } from "@/lib/constants";

const details = [
  { icon: MapPin, label: "Location", value: siteConfig.location },
  { icon: Phone, label: "Phone", value: siteConfig.phone },
  { icon: Mail, label: "Email", value: siteConfig.email },
  {
    icon: Briefcase,
    label: "Business Inquiries",
    value: "Wholesale product inquiries and supply discussions",
    muted: true,
  },
];

export function Contact() {
  return (
    <section className="bg-surface-container-low px-margin py-space-xl lg:bg-surface lg:px-8 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-12">
        <SectionHeading
          title="Let's Discuss Your Wholesale Needs"
          description="Contact our team to learn more about our products and wholesale supply."
        />

        <div className="flex flex-col gap-space-lg lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="flex flex-col gap-space-sm rounded-xl bg-surface-container-lowest p-space-md shadow-sm lg:col-span-5 lg:gap-6 lg:p-8">
            {details.map(({ icon: Icon, label, value, muted }) => (
              <div key={label} className="flex items-start gap-space-sm lg:gap-4">
                <span className="mt-0.5 flex shrink-0 items-center justify-center text-secondary lg:mt-0 lg:size-10 lg:rounded-lg lg:bg-surface-container">
                  <Icon className="size-[22px] lg:size-5" aria-hidden />
                </span>
                <div className="flex min-w-0 flex-col lg:gap-1">
                  <span className="font-body text-label-sm font-medium text-outline lg:font-semibold lg:uppercase lg:tracking-wider lg:text-on-surface-variant">
                    {label}
                  </span>
                  <span
                    className={
                      muted
                        ? "font-body text-body-sm text-on-surface-variant"
                        : "font-body text-body-sm font-medium text-primary-container lg:text-body-md"
                    }
                  >
                    {value}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
