import * as React from "react";
import { cn } from "@/lib/utils";

const Label = React.forwardRef<HTMLLabelElement, React.ComponentProps<"label">>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("font-body text-label-md font-medium text-primary-container", className)}
      {...props}
    />
  )
);
Label.displayName = "Label";

export { Label };
