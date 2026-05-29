import type { ReactNode } from "react";
import { CmsShell } from "@/components/cms/cms-shell";
import { AdminShell } from "@/components/layout/admin-shell";

export default function CmsLayout({ children }: { children: ReactNode }) {
  return (
    <AdminShell>
      <CmsShell>{children}</CmsShell>
    </AdminShell>
  );
}
