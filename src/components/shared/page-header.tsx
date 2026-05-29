import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "surface-card flex flex-col gap-5 px-6 py-6 lg:flex-row lg:items-end lg:justify-between lg:px-7",
        className,
      )}
    >
      <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(circle_at_top_right,rgba(52,89,242,0.14),transparent_58%)] lg:block" />
      <div className="absolute left-7 top-0 h-px w-28 glass-line" />
      <div className="relative space-y-3">
        {eyebrow ? (
          <p className="eyebrow-pill">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-foreground md:text-[2rem]">
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
          {description}
        </p>
      </div>
      {actions ? (
        <div className="relative flex flex-wrap gap-3 lg:justify-end">{actions}</div>
      ) : null}
    </div>
  );
}
