import { Badge } from "@/components/ui/badge";
import { getInternshipStatusVariant } from "@/lib/cms-utils";
import type { CmsInternshipStatus } from "@/types";

export function CmsStatusBadge({ status }: { status: CmsInternshipStatus }) {
  return <Badge variant={getInternshipStatusVariant(status)}>{status}</Badge>;
}
