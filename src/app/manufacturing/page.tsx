import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { FacilityOverview } from "@/components/manufacturing/facility-overview";
import { ProcessDetail } from "@/components/manufacturing/process-detail";
import { CapacityGrid } from "@/components/manufacturing/capacity-grid";
import { QualityControl } from "@/components/manufacturing/quality-control";
import { Gallery } from "@/components/manufacturing/gallery";
import { WholesaleCta } from "@/components/sections/wholesale-cta";

export const metadata: Metadata = {
  title: "Manufacturing",
  description:
    "See how our garments are made in Addis Ababa: facility, production process, capacity, lead times and quality checks.",
};

export default function ManufacturingPage() {
  return (
    <>
      <PageHeader
        title="Our Manufacturing"
        description="From fabric to packed cartons, see how we make everyday garments for wholesale retailers."
      />
      <FacilityOverview />
      <ProcessDetail />
      <CapacityGrid />
      <QualityControl />
      <Gallery />
      <WholesaleCta />
    </>
  );
}
