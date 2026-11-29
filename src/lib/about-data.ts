import { Clock, Handshake, ShieldCheck, Users, type LucideIcon } from "lucide-react";

/**
 * ⚠️ SAMPLE DATA – all text, years and roles below are INVENTED for design review.
 * Replace with the company's real story before launch.
 * Images: put files in /public/images/about/ and set `src`.
 */

type Img = { src?: string; alt: string; label: string };

export const storyImage: Img = {
  src: "/images/about/story.webp",
  alt: "The team at work on the production floor in Addis Ababa",
  label: "About image – team on the production floor",
};

export const mission = {
  title: "Our Mission",
  text: "To make dependable everyday garments and supply retailers with consistent quality, clear communication and fair business.",
};

export const vision = {
  title: "Our Vision",
  text: "To be the Ethiopian garment supplier that retailers trust first, and to grow our wholesale network across the country and beyond.",
};

export const values: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: ShieldCheck,
    title: "Quality first",
    description: "Every piece is checked before it ships. We would rather fix a defect than send it out.",
  },
  {
    icon: Clock,
    title: "Reliable delivery",
    description: "We give honest lead times and keep to them, so retailers can plan their stock.",
  },
  {
    icon: Handshake,
    title: "Honest partnerships",
    description: "Clear prices, clear communication and no surprises. We build for the long term.",
  },
  {
    icon: Users,
    title: "Respect for people",
    description: "Our team is our strength. We offer steady work and a safe, tidy workplace.",
  },
];

export const milestones = [
  { year: "2019", title: "Started small", description: "Began with a handful of sewing machines and one product: men's underwear." },
  { year: "2021", title: "Added T-shirts", description: "Expanded into everyday T-shirts and moved into a larger workshop." },
  { year: "2022", title: "Grew the team", description: "Doubled our production team and opened a dedicated cutting and inspection area." },
  { year: "2024", title: "Wholesale focus", description: "Shifted to supplying retailers directly across Addis Ababa and other regions." },
];

export const team: { role: string; name: string; image: Img }[] = [
  {
    name: "Nuzefa Mujib",
    role: "Founder & Managing Director",
    image: { src: "/images/about/team-director.webp", alt: "Portrait of the managing director", label: "Portrait – managing director" },
  },
  {
    name: "Meron Assefa",
    role: "Production Manager",
    image: { src: "/images/about/team-production.webp", alt: "Portrait of the production manager", label: "Portrait – production manager" },
  },
  {
    name: "Henok Girma",
    role: "Quality & Dispatch Lead",
    image: { src: "/images/about/team-quality.webp", alt: "Portrait of the quality lead", label: "Portrait – quality lead" },
  },
];
