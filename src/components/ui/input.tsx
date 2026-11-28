import * as React from "react";
import { cn } from "@/lib/utils";

export const fieldClasses =
  "w-full rounded-sm bg-surface-container-low px-3 font-body text-body-sm text-on-surface outline-none transition-all placeholder:text-outline focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary-container lg:rounded-lg lg:px-4";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input ref={ref} type={type} className={cn("h-11", fieldClasses, className)} {...props} />
  )
);
Input.displayName = "Input";

export { Input };
