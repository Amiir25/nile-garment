import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/constants";

type LogoProps = {
  className?: string;
  priority?: boolean; // Set true for the header logo so it loads first
  asLink?: boolean; // Wrap the logo in a link to the home page
};

export function Logo({ className, priority = false, asLink = true }: LogoProps) {
  const image = (
    <Image
      src="/images/logo.webp"
      alt="Nile Garment Manufacturing"
      width={200}
      height={48}
      priority={priority}
      className={cn("h-9 w-auto lg:h-11", className)}
    />
  );

  if (!asLink) return image;

  return (
    <Link href={routes.home} aria-label="Nile Garment Manufacturing – Home" className="inline-flex items-center">
      {image}
    </Link>
  );
}