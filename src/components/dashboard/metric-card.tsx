import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface MetricCardProps {
  label: string;
  value: string;
  detail: string;
  icon: ReactNode;
}

export function MetricCard({ label, value, detail, icon }: MetricCardProps) {
  return (
    <Card className="group bg-surface/90 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_28px_70px_-40px_rgba(52,89,242,0.35)]">
      <CardContent className="space-y-5 p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <div className="flex size-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(52,89,242,0.16),rgba(52,89,242,0.05))] text-primary shadow-[0_18px_30px_-24px_rgba(52,89,242,0.68)]">
            {icon}
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-[2rem] font-semibold tracking-tight text-foreground">
            {value}
          </p>
          <p className="text-sm leading-6 text-muted-foreground">{detail}</p>
        </div>
        <div className="soft-divider" />
      </CardContent>
    </Card>
  );
}
