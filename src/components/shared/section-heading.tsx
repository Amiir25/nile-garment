import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-space-xs lg:gap-3", className)}>
      <h2 className="font-headline text-headline-md font-semibold tracking-tight text-primary-container lg:text-headline-lg lg:font-bold">
        {title}
      </h2>
      {description && (
        <p className="font-body text-body-sm text-outline lg:text-body-md lg:text-on-surface-variant">
          {description}
        </p>
      )}
    </div>
  );
}
