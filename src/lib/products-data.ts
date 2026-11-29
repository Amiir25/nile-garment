/**
 * SAMPLE DATA – replace with your real range.
 * Images: put files in /public/images/products/ and set `image.src`.
 */
export type ProductCategory = "underwear" | "tshirts" | "other";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  /** Minimum wholesale order in pieces */
  minOrder: number;
  image: { src?: string; alt: string; label: string };
};

export const productCategories: { value: "all" | ProductCategory; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "underwear", label: "Men's Underwear" },
  { value: "tshirts", label: "T-Shirts" },
  { value: "other", label: "Other Garments" },
];

const c = {
  navy: { name: "Navy", hex: "#142B45" },
  white: { name: "White", hex: "#FFFFFF" },
  grey: { name: "Grey", hex: "#9AA0A6" },
  black: { name: "Black", hex: "#171C22" },
  sage: { name: "Sage green", hex: "#49654E" },
  red: { name: "Red", hex: "#B3261E" },
};

const sizes = ["S", "M", "L", "XL"];

export const products: Product[] = [
  {
    slug: "boxer-briefs",
    name: "Boxer Briefs",
    category: "underwear",
    description: "Soft, fitted everyday underwear with a comfortable elastic waistband.",
    sizes,
    colors: [c.navy, c.black, c.grey, c.white],
    minOrder: 100,
    image: { src: "/images/products/boxer-briefs.webp", alt: "Folded men's boxer briefs", label: "Product image – boxer briefs" },
  },
  {
    slug: "boxer-shorts",
    name: "Boxer Shorts",
    category: "underwear",
    description: "Relaxed-fit boxer shorts for all-day comfort.",
    sizes,
    colors: [c.navy, c.red, c.white, c.black],
    minOrder: 100,
    image: { src: "/images/products/boxer-shorts.webp", alt: "Folded men's boxer shorts", label: "Product image – boxer shorts" },
  },
  {
    slug: "trunks",
    name: "Trunks",
    category: "underwear",
    description: "Short-leg trunks with a smooth, flat-seam finish.",
    sizes,
    colors: [c.black, c.grey, c.navy],
    minOrder: 100,
    image: { src: "/images/products/trunks.webp", alt: "Folded men's trunks", label: "Product image – trunks" },
  },
  {
    slug: "crew-neck-tshirt",
    name: "Crew Neck T-Shirt",
    category: "tshirts",
    description: "A classic everyday T-shirt with a ribbed collar and a clean hem.",
    sizes,
    colors: [c.white, c.black, c.navy, c.grey, c.sage],
    minOrder: 100,
    image: { src: "/images/products/crew-neck-tshirt.webp", alt: "Folded crew neck T-shirts", label: "Product image – crew neck T-shirt" },
  },
  {
    slug: "v-neck-tshirt",
    name: "V-Neck T-Shirt",
    category: "tshirts",
    description: "A lighter, open-neck T-shirt that layers well.",
    sizes,
    colors: [c.white, c.navy, c.grey],
    minOrder: 100,
    image: { src: "/images/products/v-neck-tshirt.webp", alt: "Folded V-neck T-shirts", label: "Product image – V-neck T-shirt" },
  },
  {
    slug: "long-sleeve-tshirt",
    name: "Long Sleeve T-Shirt",
    category: "tshirts",
    description: "A long-sleeve option for cooler mornings and evenings.",
    sizes,
    colors: [c.black, c.navy, c.grey],
    minOrder: 100,
    image: { src: "/images/products/long-sleeve-tshirt.webp", alt: "Folded long sleeve T-shirts", label: "Product image – long sleeve T-shirt" },
  },
  {
    slug: "undershirt",
    name: "Sleeveless Undershirt",
    category: "other",
    description: "A light vest for everyday wear under shirts.",
    sizes,
    colors: [c.white, c.grey],
    minOrder: 100,
    image: { src: "/images/products/undershirt.webp", alt: "Folded sleeveless undershirts", label: "Product image – undershirt" },
  },
  {
    slug: "cotton-shorts",
    name: "Cotton Shorts",
    category: "other",
    description: "Casual shorts with an elastic waist for home and leisure.",
    sizes,
    colors: [c.navy, c.grey, c.black],
    minOrder: 100,
    image: { src: "/images/products/cotton-shorts.webp", alt: "Folded cotton shorts", label: "Product image – cotton shorts" },
  },
  {
    slug: "socks",
    name: "Everyday Socks",
    category: "other",
    description: "Cushioned socks with a ribbed cuff, sold in pairs.",
    sizes: ["One size"],
    colors: [c.white, c.black, c.grey, c.navy],
    minOrder: 200,
    image: { src: "/images/products/socks.webp", alt: "Rolled pairs of cotton socks", label: "Product image – socks" },
  },
];
