"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  BriefcaseBusiness,
  FileBadge2,
  LayoutDashboard,
  Menu,
  Settings,
  Sparkles,
  UserRound,
} from "lucide-react";
import type { ReactNode } from "react";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { AppLogo } from "@/components/shared/app-logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { appNavigation } from "@/lib/constants/navigation";
import { getCvCompletionScore } from "@/lib/cv-utils";
import { cn, getInitials } from "@/lib/utils";

const iconMap = {
  dashboard: LayoutDashboard,
  briefcase: BriefcaseBusiness,
  bookmark: Bookmark,
  kanban: Sparkles,
  file: FileBadge2,
  user: UserRound,
  settings: Settings,
};

function SidebarNav() {
  const pathname = usePathname();
  const { profile, applications, savedInternshipIds, cv } = useAttachmate();
  const cvScore = getCvCompletionScore(cv);

  return (
    <div className="flex h-full flex-col">
      <div className="relative">
        <div className="absolute -left-5 top-4 size-24 rounded-full bg-primary/18 blur-3xl" />
        <AppLogo href="/dashboard" />
      </div>

      <div className="mt-8 rounded-[30px] border border-white/10 bg-white/6 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
          Welcome back
        </p>
        <p className="mt-2 font-display text-xl font-semibold text-white">
          {profile.fullName}
        </p>
        <p className="mt-1 text-sm text-slate-400">{profile.degree}</p>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-[22px] bg-white/7 p-3">
            <p className="text-slate-400">Tracked</p>
            <p className="mt-1 text-lg font-semibold text-white">
              {applications.length}
            </p>
          </div>
          <div className="rounded-[22px] bg-white/7 p-3">
            <p className="text-slate-400">Saved</p>
            <p className="mt-1 text-lg font-semibold text-white">
              {savedInternshipIds.length}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-[22px] bg-[linear-gradient(135deg,rgba(52,89,242,0.22),rgba(93,126,255,0.12))] p-3 text-sm text-slate-200">
          CV strength score
          <p className="mt-1 text-2xl font-semibold text-white">{cvScore}%</p>
        </div>
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-2">
        {appNavigation.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive =
            item.href === "/dashboard"
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-[22px] px-4 py-3 text-sm font-medium text-slate-300 transition",
                isActive
                  ? "bg-white text-slate-950 shadow-[0_18px_30px_-20px_rgba(255,255,255,0.85)]"
                  : "hover:bg-white/8 hover:text-white",
              )}
            >
              <span
                className={cn(
                  "absolute left-2 top-1/2 h-7 w-1 -translate-y-1/2 rounded-full bg-primary opacity-0 transition",
                  isActive && "opacity-100",
                )}
              />
              <span
                className={cn(
                  "flex size-9 items-center justify-center rounded-2xl border transition",
                  isActive
                    ? "border-slate-200 bg-slate-100 text-slate-900"
                    : "border-white/10 bg-white/6 text-slate-300 group-hover:border-white/18 group-hover:bg-white/10",
                )}
              >
                <Icon className="size-4" />
              </span>
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="rounded-[30px] border border-white/10 bg-white/6 p-5 text-sm text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <p className="font-semibold text-white">Demo workspace</p>
        <p className="mt-2 leading-6 text-slate-400">
          Supabase wiring is ready. Add your keys to switch from local demo data
          to a backend-backed experience.
        </p>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { profile, authUser } = useAttachmate();

  return (
    <div className="page-backdrop min-h-screen bg-[linear-gradient(180deg,#f4f7fc_0%,#eef4fb_100%)]">
      <div className="mx-auto grid min-h-screen max-w-[1620px] gap-6 px-4 py-4 lg:grid-cols-[320px_1fr] lg:px-6">
        <aside className="surface-card-dark hidden p-6 text-sidebar-foreground lg:block">
          <SidebarNav />
        </aside>

        <div className="flex min-h-screen flex-col gap-4">
          <header className="surface-card sticky top-4 z-30 flex items-center justify-between gap-4 px-4 py-3 md:px-6">
            <div className="flex items-center gap-3">
              <Sheet>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="outline" size="icon">
                    <Menu className="size-4" />
                    <span className="sr-only">Open navigation</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="bg-sidebar p-0 text-white">
                  <div className="h-full p-6">
                    <SheetTitle className="sr-only">Navigation</SheetTitle>
                    <SidebarNav />
                  </div>
                </SheetContent>
              </Sheet>

              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">
                  Built for Zimbabwean students and graduates
                </p>
                <p className="font-display text-lg font-semibold">
                  One place to find, track, and improve
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-border/80 bg-white/76 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground md:flex">
                Demo workspace
              </div>
              <div className="flex items-center gap-3 rounded-full border border-border/85 bg-white/78 px-4 py-2 shadow-[0_18px_32px_-28px_rgba(19,33,59,0.45)]">
                <Avatar className="size-11">
                  <AvatarFallback>{getInitials(profile.fullName)}</AvatarFallback>
                </Avatar>
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-foreground">
                    {profile.fullName}
                  </p>
                  <p className="text-xs text-muted-foreground">{authUser?.email}</p>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 pb-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
