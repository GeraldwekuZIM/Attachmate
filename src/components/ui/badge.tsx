import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.08em] uppercase shadow-[0_12px_24px_-20px_rgba(19,33,59,0.28)]",
  {
    variants: {
      variant: {
        default:
          "border-primary/12 bg-[linear-gradient(180deg,rgba(52,89,242,0.16),rgba(52,89,242,0.08))] text-primary",
        secondary:
          "border-secondary/90 bg-[linear-gradient(180deg,rgba(221,231,255,0.95),rgba(232,239,255,0.72))] text-secondary-foreground",
        outline:
          "border-border/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(248,251,255,0.76))] text-foreground",
        success:
          "border-emerald-200 bg-[linear-gradient(180deg,rgba(236,253,245,0.96),rgba(209,250,229,0.78))] text-emerald-700",
        warning:
          "border-amber-200 bg-[linear-gradient(180deg,rgba(255,251,235,0.96),rgba(254,243,199,0.78))] text-amber-700",
        destructive:
          "border-rose-200 bg-[linear-gradient(180deg,rgba(255,241,242,0.96),rgba(255,228,230,0.82))] text-rose-700",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
