import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <Card className="border-dashed border-border/90 bg-surface/88">
      <CardContent className="flex flex-col items-center justify-center gap-5 py-14 text-center">
        <div className="flex size-16 items-center justify-center rounded-[28px] bg-[linear-gradient(135deg,rgba(52,89,242,0.14),rgba(52,89,242,0.06))] text-primary shadow-[0_22px_40px_-28px_rgba(52,89,242,0.72)]">
          {icon}
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
            {title}
          </h3>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">
            {description}
          </p>
        </div>
        {action}
      </CardContent>
    </Card>
  );
}
