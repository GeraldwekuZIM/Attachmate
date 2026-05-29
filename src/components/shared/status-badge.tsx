import { Badge } from "@/components/ui/badge";
import type { ApplicationStatus } from "@/types";

interface StatusBadgeProps {
  status: ApplicationStatus;
}

const statusVariantMap: Record<
  ApplicationStatus,
  "default" | "warning" | "success" | "secondary" | "destructive"
> = {
  Interested: "secondary",
  Applied: "default",
  Interview: "warning",
  Offer: "success",
  Rejected: "destructive",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Badge variant={statusVariantMap[status]}>{status}</Badge>;
}
