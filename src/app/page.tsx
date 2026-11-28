import { Hero } from "@/components/sections/hero";
import { ProductCategories } from "@/components/sections/product-categories";
import { WhyUs } from "@/components/sections/why-us";
import { Process } from "@/components/sections/process";
import { CompanyIntro } from "@/components/sections/company-intro";
import { WholesaleCta } from "@/components/sections/wholesale-cta";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductCategories />
      <WhyUs />
      <Process />
      <CompanyIntro />
      <WholesaleCta />
      <Contact />
    </>
  );
}
