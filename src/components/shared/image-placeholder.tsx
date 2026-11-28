import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  src?: string;
  alt: string;
  /** Text shown inside the placeholder while no image is set */
  label: string;
  /** Tailwind aspect classes, e.g. "aspect-[4/3] md:aspect-[16/10]" */
  aspect?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function ImagePlaceholder({
  src,
  alt,
  label,
  aspect = "aspect-[4/3]",
  className,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: Props) {
  return (
    <div className={cn("relative w-full overflow-hidden bg-surface-container", aspect, className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-dashed border-outline-variant p-4 text-center text-on-surface-variant"
        >
          <ImageIcon className="size-8 text-outline" aria-hidden />
          <span className="font-body text-label-md">{label}</span>
        </div>
      )}
    </div>
  );
}
