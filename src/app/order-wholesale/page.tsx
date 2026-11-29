import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { OrderForm } from "@/components/order/order-form";
import { OrderSidebar } from "@/components/order/order-sidebar";

export const metadata: Metadata = {
  title: "Order Wholesale",
  description:
    "Choose your garments and quantities and send a wholesale order request. We reply with prices and lead times within one business day.",
};

export default function OrderWholesalePage() {
  return (
    <>
      <PageHeader
        title="Order Wholesale"
        description="Choose your products and quantities. We reply with prices and lead times within one business day."
      />

      <section className="bg-surface-container-low px-margin py-space-xl lg:bg-surface lg:px-8 lg:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-space-lg lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-8">
            {/* useSearchParams (for ?product=) requires a Suspense boundary */}
            <Suspense fallback={<div className="min-h-96 animate-pulse rounded-xl bg-surface-container-lowest" />}>
              <OrderForm />
            </Suspense>
          </div>
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <OrderSidebar />
          </aside>
        </div>
      </section>
    </>
  );
}
