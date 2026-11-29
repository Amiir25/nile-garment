import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { ProductCatalog } from "@/components/products/product-catalog";
import { WholesaleCta } from "@/components/sections/wholesale-cta";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Wholesale men's underwear, T-shirts and other everyday garments manufactured in Addis Ababa, Ethiopia.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        description="Everyday garments made in Addis Ababa and supplied to retailers in bulk. Choose a category, then request a quote."
      />
      <ProductCatalog />
      <WholesaleCta />
    </>
  );
}
