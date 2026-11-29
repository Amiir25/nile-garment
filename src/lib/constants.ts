import {
  Building2,
  Cog,
  Factory,
  Handshake,
  Headset,
  Package,
  Shirt,
  type LucideIcon,
} from "lucide-react";

export const siteConfig = {
  name: "NILE GARMENT MANUFACTURING",
  shortName: "Nile Garment",
  /** The Stitch header shows "Zhelelan Trading" – change here if that is a mistake. */
  headerBrand: "Zhelelan Trading",
  locationShort: "Addis Ababa, ET",
  location: "Addis Ababa, Ethiopia",
  phone: "+251 123 456 789",
  email: "info@nilegarment.com",
  tagline: "Quality garment manufacturing and wholesale supply in Ethiopia.",
};

export const routes = {
  home: "/",
  products: "/products",
  manufacturing: "/manufacturing",
  about: "/about-us",
  contact: "/contact",
  order: "/order-wholesale",
} as const;

export type NavItem = {
  label: string;
  mobileLabel: string;
  href: string;
  icon: LucideIcon;
};

export const navItems: NavItem[] = [
  { label: "Home", mobileLabel: "Home", href: routes.home, icon: Factory },
  { label: "Products", mobileLabel: "Products", href: routes.products, icon: Shirt },
  { label: "Manufacturing", mobileLabel: "Facility", href: routes.manufacturing, icon: Cog },
  { label: "About Us", mobileLabel: "About", href: routes.about, icon: Building2 },
  { label: "Contact", mobileLabel: "Contact", href: routes.contact, icon: Headset },
];

/**
 * Put real photos in /public/images and set `src` (e.g. "/images/hero.jpg").
 * While `src` is undefined a labelled placeholder box is rendered instead.
 */
export const images = {
  logo: {
    src: "/images/logo.webp",
    alt: "",
  },
  hero: {
    src: "/images/hero.webp",
    alt: "Garment manufacturing workshop in Addis Ababa with cutting tables and fabric rolls",
    label: "Hero image – garment workshop, Addis Ababa",
  },
  company: {
    src: "/images/company.webp",
    alt: "Neatly organised garment assembly floor in Addis Ababa",
    label: "Company image – assembly floor",
  },
};

export const products = [
  {
    title: "Men's Underwear",
    description: "Comfortable everyday underwear manufactured for wholesale retailers.",
    href: routes.products,
    image: {
      src: "/images/products/underwear.webp",
      alt: "Folded men's boxer briefs and trunks in navy, grey and charcoal",
      label: "Product image – men's underwear",
    },
  },
  {
    title: "T-Shirts",
    description: "Versatile everyday T-shirts available in different sizes and colors.",
    href: routes.products,
    image: {
      src: "/images/products/tshirts.webp",
      alt: "Stack of folded crew neck cotton t-shirts in white, grey and navy",
      label: "Product image – T-shirts",
    },
  },
  {
    title: "Other Garments",
    description: "Discover additional garment products manufactured by our company.",
    href: routes.products,
    image: {
      src: "/images/products/other-garments.webp",
      alt: "Folded wholesale apparel and utility garments on a shelf",
      label: "Product image – other garments",
    },
  },
];

export const benefits = [
  {
    icon: Cog,
    title: "Consistent Production",
    description: "A focused manufacturing process designed to deliver consistent garment quality.",
  },
  {
    icon: Package,
    title: "Wholesale Focus",
    description:
      "We understand the needs of retailers and the importance of dependable wholesale supply.",
  },
  {
    icon: Handshake,
    title: "Business Partnership",
    description:
      "We aim to build long-term relationships with retailers through clear communication and reliable service.",
  },
];

export const processSteps = [
  { title: "Fabric Selection", description: "Selecting suitable raw fabrics for the intended garment." },
  { title: "Cutting", description: "Preparing fabric pieces according to garment specifications." },
  { title: "Stitching & Assembly", description: "Transforming cut fabric into finished garments." },
  {
    title: "Quality Inspection",
    description: "Inspecting finished garments before packaging and distribution.",
  },
];

export const productInterestOptions = [
  { value: "underwear", label: "Men's Underwear" },
  { value: "tshirts", label: "T-Shirts" },
  { value: "other", label: "Other Garments" },
  { value: "general", label: "General Wholesale Inquiry" },
];
