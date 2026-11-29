import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { OurStory } from "@/components/about/our-story";
import { MissionVision } from "@/components/about/mission-vision";
import { Values } from "@/components/about/values";
import { Journey } from "@/components/about/journey";
import { Team } from "@/components/about/team";
import { WholesaleCta } from "@/components/sections/wholesale-cta";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about our Ethiopian garment manufacturing company: our story, mission, values and the team behind every wholesale order.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        description="An Ethiopian garment manufacturer focused on dependable wholesale supply and lasting partnerships."
      />
      <OurStory />
      <MissionVision />
      <Values />
      <Journey />
      <Team />
      <WholesaleCta />
    </>
  );
}
