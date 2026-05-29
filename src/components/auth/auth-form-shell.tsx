import type { ReactNode } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { AppLogo } from "@/components/shared/app-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface AuthFormShellProps {
  title: string;
  description: string;
  footerLabel: string;
  footerHref: string;
  footerAction: string;
  children: ReactNode;
}

export function AuthFormShell({
  title,
  description,
  footerLabel,
  footerHref,
  footerAction,
  children,
}: AuthFormShellProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="order-2 lg:order-1">
        <div className="mb-6">
          <AppLogo />
        </div>
        <Card className="overflow-hidden bg-surface/92">
          <CardContent className="grid gap-10 p-8">
            <div className="space-y-3">
              <div className="eyebrow-pill">
                <ShieldCheck className="size-3.5" />
                Secure career workflow
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                  {title}
                </h1>
                <p className="max-w-lg text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
            {children}
            <p className="text-sm text-muted-foreground">
              {footerLabel}{" "}
              <Link
                href={footerHref}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                {footerAction}
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="order-1 space-y-5 lg:order-2">
        <Card className="surface-card-dark overflow-hidden">
          <CardContent className="space-y-6 p-8">
            <div className="space-y-3">
              <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                Why students keep returning
              </div>
              <h2 className="text-3xl font-semibold tracking-tight">
                A career dashboard that feels calm, not chaotic
              </h2>
              <p className="text-sm leading-6 text-slate-300">
                AttachMate combines discovery, structure, and practical CV help
                so you can stop juggling tabs, reminders, and messy notes.
              </p>
            </div>
            <div className="grid gap-3">
              {[
                "Smart internship recommendations based on your preferences",
                "A pipeline tracker with notes, deadlines, and follow-ups",
                "A guided CV builder with live feedback and templates",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-[22px] border border-white/10 bg-white/5 px-4 py-3 text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <ArrowRight className="size-4 text-blue-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-white/6 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Focus
                </p>
                <p className="mt-3 text-xl font-semibold text-white">
                  Calm, usable workflow
                </p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/6 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Outcome
                </p>
                <p className="mt-3 text-xl font-semibold text-white">
                  More consistent applications
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <div className="inset-card p-5">
          <p className="text-sm leading-6 text-muted-foreground">
            Supabase auth is scaffolded, but the app also works in demo mode so
            the full experience can be explored immediately.
          </p>
          <div className="mt-4">
            <Button variant="outline" asChild>
              <Link href="/">Back to landing page</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
