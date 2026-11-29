import { Clock, Gauge, Package, Shirt, type LucideIcon } from "lucide-react";

/**
 * ⚠️ SAMPLE DATA – every number and claim below is INVENTED for design review.
 * Replace with the company's real figures before launch.
 * Images: put files in /public/images/manufacturing/ and set `image.src`.
 */

type Img = { src?: string; alt: string; label: string };

export const facilityFacts = [
  { value: "40", label: "Sewing machines" },
  { value: "60", label: "Team members" },
  { value: "1,200 m²", label: "Production floor" },
  { value: "Addis Ababa", label: "Location" },
];

export const facilityImage: Img = {
  src: "/images/manufacturing/facility.webp",
  alt: "Production floor of the garment factory in Addis Ababa",
  label: "Facility image – production floor",
};

export const processDetails: {
  title: string;
  description: string;
  points: string[];
  image: Img;
}[] = [
  {
    title: "Fabric Selection",
    description:
      "Every order starts with the fabric. We choose knit cotton suited to the garment and check each roll before it reaches the cutting table.",
    points: ["Fabric checked on arrival", "Weight and color confirmed", "Matched to the garment type"],
    image: { src: "/images/manufacturing/process-fabric.webp", alt: "Rolls of cotton fabric on a wooden rack", label: "Process image – fabric rolls" },
  },
  {
    title: "Cutting",
    description:
      "Fabric is laid out in layers and cut to pattern. Careful cutting keeps sizes consistent from the first piece to the last.",
    points: ["Patterns per size", "Layered cutting for accuracy", "Pieces bundled and labeled"],
    image: { src: "/images/manufacturing/process-cutting.webp", alt: "Workers cutting fabric on a long cutting table", label: "Process image – cutting table" },
  },
  {
    title: "Stitching & Assembly",
    description:
      "Cut pieces move to our sewing lines, where each operator handles a set step. Collars, hems and waistbands are finished with reinforced stitching.",
    points: ["Dedicated sewing lines", "Reinforced stress points", "Trimmed and cleaned threads"],
    image: { src: "/images/manufacturing/process-sewing.webp", alt: "Sewing line with workers at industrial machines", label: "Process image – sewing line" },
  },
  {
    title: "Quality Inspection",
    description:
      "Finished garments are inspected piece by piece before they are folded and packed, so retailers receive what they ordered.",
    points: ["Every piece checked", "Defects set aside", "Counted and packed by size"],
    image: { src: "/images/manufacturing/process-inspection.webp", alt: "Inspection table with finished T-shirts", label: "Process image – inspection" },
  },
];

export const capacity: { icon: LucideIcon; value: string; label: string; note: string }[] = [
  { icon: Gauge, value: "20,000 pcs", label: "Monthly capacity", note: "Across all product lines" },
  { icon: Package, value: "100 pcs", label: "Minimum order", note: "Per style and color" },
  { icon: Clock, value: "2–3 weeks", label: "Typical lead time", note: "After sample approval" },
  { icon: Shirt, value: "5–7 days", label: "Sample turnaround", note: "For standard styles" },
];

export const qualityChecks = [
  "Stitching strength and seam finish",
  "Size and measurement accuracy",
  "Color consistency across the batch",
  "Fabric flaws, holes and stains",
  "Loose threads and clean trimming",
  "Correct count, folding and packing",
];

export const galleryImages: Img[] = [
  { src: "/images/manufacturing/gallery-cutting.webp", alt: "Cutting table with fabric layers", label: "Gallery – cutting table" },
  { src: "/images/manufacturing/gallery-sewing.webp", alt: "Operator sewing a T-shirt", label: "Gallery – sewing" },
  { src: "/images/manufacturing/gallery-inspection.webp", alt: "Finished garments being inspected", label: "Gallery – inspection" },
  { src: "/images/manufacturing/gallery-folding.webp", alt: "Folded T-shirts ready for packing", label: "Gallery – folding" },
  { src: "/images/manufacturing/gallery-dispatch.webp", alt: "Cartons stacked for dispatch", label: "Gallery – dispatch" },
  { src: "/images/manufacturing/gallery-supplies.webp", alt: "Thread spools and sewing supplies", label: "Gallery – supplies" },
];
