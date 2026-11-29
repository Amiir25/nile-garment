import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactDetails } from "@/components/contact/contact-details";
import { LocationMap } from "@/components/contact/location-map";
import { Faq } from "@/components/contact/faq";
import { InquiryForm } from "@/components/forms/inquiry-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact our Ethiopian garment manufacturing team in Addis Ababa by phone, Telegram, email or inquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        description="Call, message or send an inquiry. We will reply within one business day."
      />

      <section className="bg-surface-container-low px-margin py-space-xl lg:bg-surface lg:px-8 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:gap-12">
          <SectionHeading
            title="Let's Discuss Your Wholesale Needs"
            description="Choose the way that suits you best."
          />
          <div className="flex flex-col gap-space-lg lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-5">
              <ContactDetails />
            </div>
            <div className="lg:col-span-7">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      <LocationMap />
      <Faq />
    </>
  );
}
