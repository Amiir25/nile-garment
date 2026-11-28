import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-body text-label-md font-semibold transition-all active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container/40 disabled:pointer-events-none disabled:opacity-70",
  {
    variants: {
      variant: {
        default: "bg-primary-container text-on-primary shadow-sm hover:bg-primary",
        outline:
          "bg-surface-container-lowest text-primary-container shadow-[inset_0_0_0_1.5px_var(--color-primary-container)] hover:bg-surface-container",
        inverse:
          "bg-surface-container-lowest text-primary-container shadow-sm hover:bg-surface-container-low",
        link: "text-primary-container hover:text-secondary",
        linkInverse: "text-on-primary underline underline-offset-4 hover:text-tertiary-fixed",
      },
      size: {
        default: "h-12 rounded-sm px-space-lg lg:rounded-lg",
        sm: "h-10 rounded-lg px-space-md",
        link: "h-auto p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
