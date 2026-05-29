import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(
            "flex h-12 w-full appearance-none rounded-2xl border border-white/75 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,251,255,0.92))] px-4 py-3 pr-10 text-sm font-medium text-foreground shadow-[0_20px_34px_-28px_rgba(19,33,59,0.42)] outline-none transition-[border-color,box-shadow,transform,background-color] duration-200 hover:border-primary/24 focus-visible:-translate-y-px focus-visible:border-primary/35 focus-visible:ring-4 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-destructive/40 aria-invalid:bg-destructive/5 aria-invalid:focus-visible:ring-destructive/10",
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/90" />
      </div>
    );
  },
);
Select.displayName = "Select";

export { Select };
