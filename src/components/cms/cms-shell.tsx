"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { adminNavigation } from "@/lib/constants/navigation";
import { cn } from "@/lib/utils";

export function CmsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="space-y-6">
      <div className="surface-card overflow-hidden px-6 py-6 lg:px-7">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(52,89,242,0.16),transparent_34%)]" />
        <div className="relative flex flex-col gap-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="eyebrow-pill">
                <ShieldCheck className="size-3.5" />
                Admin CMS
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                  Manage listings, companies, and landing content without the clutter
                </h2>
                <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
                  This admin side is intentionally lean: edit what matters, publish
                  changes quickly, and keep the student-facing experience fresh.
                </p>
              </div>
            </div>

            <div className="inset-card space-y-3 px-4 py-4">
              <div className="flex flex-wrap gap-2">
                <Badge>Demo-backed</Badge>
                <Badge variant="secondary">Local persistence</Badge>
              </div>
              <Button variant="outline" asChild>
                <Link href="/internships">
                  View live listings
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2">
            {adminNavigation.map((item) => {
              const isActive =
                item.href === "/admin"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-200",
                    isActive
                      ? "border-primary/20 bg-[linear-gradient(135deg,#3459f2,#4d7aff)] text-primary-foreground shadow-[0_18px_32px_-18px_rgba(52,89,242,0.72)]"
                      : "border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(248,251,255,0.8))] text-foreground shadow-[0_16px_28px_-24px_rgba(19,33,59,0.24)] hover:-translate-y-0.5 hover:border-primary/18 hover:bg-white",
                  )}
                >
                  {isActive ? <Sparkles className="size-4" /> : null}
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {children}
    </div>
  );
}
