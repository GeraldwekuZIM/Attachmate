import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring active:translate-y-0",
  {
    variants: {
      variant: {
        default:
          "border border-primary/20 bg-[linear-gradient(135deg,#3459f2,#4d7aff)] text-primary-foreground shadow-[0_18px_44px_-20px_rgba(52,89,242,0.78)] hover:-translate-y-0.5 hover:shadow-[0_24px_52px_-20px_rgba(52,89,242,0.88)]",
        secondary:
          "border border-secondary/60 bg-secondary/88 text-secondary-foreground shadow-[0_18px_40px_-32px_rgba(61,93,173,0.45)] hover:-translate-y-0.5 hover:bg-secondary",
        outline:
          "border border-border/90 bg-white/82 text-foreground shadow-[0_16px_36px_-28px_rgba(19,33,59,0.36)] backdrop-blur-md hover:-translate-y-0.5 hover:bg-white",
        ghost:
          "text-foreground hover:bg-white/72 hover:shadow-[0_12px_28px_-26px_rgba(19,33,59,0.4)]",
        destructive:
          "border border-destructive/20 bg-destructive text-destructive-foreground shadow-[0_18px_44px_-20px_rgba(220,38,38,0.5)] hover:-translate-y-0.5 hover:bg-destructive/92",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-6 text-base",
        icon: "size-10 rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
