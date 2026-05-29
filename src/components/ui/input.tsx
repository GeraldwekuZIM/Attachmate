import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-2xl border border-white/75 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,251,255,0.92))] px-4 py-3 text-sm font-medium text-foreground shadow-[0_20px_34px_-28px_rgba(19,33,59,0.42)] outline-none transition-[border-color,box-shadow,transform,background-color] duration-200 placeholder:text-muted-foreground/85 hover:border-primary/24 focus-visible:-translate-y-px focus-visible:border-primary/35 focus-visible:ring-4 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-destructive/40 aria-invalid:bg-destructive/5 aria-invalid:focus-visible:ring-destructive/10",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
