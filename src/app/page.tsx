"use client";

import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardList,
  FileBadge2,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { MarketingNavbar } from "@/components/layout/marketing-navbar";
import { AppLogo } from "@/components/shared/app-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: <BriefcaseBusiness className="size-5" />,
    title: "Curated internship discovery",
    description:
      "Search realistic student-friendly internship listings with filters for field, mode, location, and deadlines.",
  },
  {
    icon: <ClipboardList className="size-5" />,
    title: "Application tracker that feels useful",
    description:
      "Organize every internship across interested, applied, interview, offer, and rejected stages with notes and reminders.",
  },
  {
    icon: <FileBadge2 className="size-5" />,
    title: "Guided CV building",
    description:
      "Draft your CV section by section, preview it live, switch templates, and improve it with practical suggestions.",
  },
];

export default function Home() {
  const { landingContent } = useAttachmate();

  return (
    <div className="min-h-screen">
      <MarketingNavbar />

      <main>
        <section className="relative overflow-hidden px-5 pb-16 pt-14 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="absolute inset-0 -z-10 subtle-grid opacity-45" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="space-y-8">
              <Badge className="w-fit rounded-full px-4 py-1.5 text-[11px] tracking-[0.18em] uppercase">
                {landingContent.heroEyebrow}
              </Badge>

              <div className="space-y-5">
                <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                  {landingContent.heroTitle}
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                  {landingContent.heroDescription}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/signup">
                    Start free
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/dashboard">View demo dashboard</Link>
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {landingContent.metrics.map((item) => (
                  <Card key={item.label} className="bg-surface/88">
                    <CardContent className="space-y-2 p-5">
                      <p className="text-3xl font-semibold tracking-tight text-foreground">
                        {item.value}
                      </p>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {item.label}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="inset-card flex items-center gap-3 p-4">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      Practical student workflow
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Less juggling, more follow-through.
                    </p>
                  </div>
                </div>
                <div className="inset-card flex items-center gap-3 p-4">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Star className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      Demo-ready from day one
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Credible data, polished interactions, clear value.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <DashboardPreview />
          </div>
        </section>

        <section id="features" className="px-5 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl space-y-8">
            <div className="section-shell">
              <div className="space-y-3">
                <p className="eyebrow-pill">Why AttachMate works</p>
                <h2 className="text-4xl font-semibold tracking-tight">
                  Everything that matters in one focused workflow
                </h2>
                <p className="max-w-3xl text-base leading-7 text-muted-foreground">
                  Most students bounce between WhatsApp groups, spreadsheets,
                  scattered listings, and unfinished CV docs. AttachMate tightens
                  that whole loop into one product.
                </p>
              </div>

              <div className="mt-8 grid gap-5 lg:grid-cols-3">
                {features.map((feature) => (
                  <Card key={feature.title} className="bg-surface-strong">
                    <CardContent className="space-y-5 p-6">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(52,89,242,0.16),rgba(52,89,242,0.05))] text-primary shadow-[0_18px_30px_-24px_rgba(52,89,242,0.68)]">
                        {feature.icon}
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold tracking-tight">
                          {feature.title}
                        </h3>
                        <p className="text-sm leading-6 text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="px-5 py-16 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <Card className="surface-card-dark overflow-hidden">
              <CardContent className="space-y-6 p-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200">
                  <Sparkles className="size-3.5" />
                  How it works
                </div>
                <h2 className="text-4xl font-semibold tracking-tight">
                  A student-friendly system, not another admin dashboard
                </h2>
                <p className="text-sm leading-7 text-slate-300">
                  Every step is tuned for people applying to internships for the
                  first time: simple decisions, strong guidance, and enough
                  structure to stay consistent week after week.
                </p>
              </CardContent>
            </Card>

            <div className="grid gap-5">
              {landingContent.howItWorksSteps.map((step, index) => (
                <Card key={step.title} className="bg-surface/90">
                  <CardContent className="flex gap-5 p-6">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 font-display text-lg font-semibold text-primary">
                      0{index + 1}
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold tracking-tight">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="preview" className="px-5 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="section-shell">
              <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="space-y-5">
                  <p className="eyebrow-pill">Product preview</p>
                  <h2 className="text-4xl font-semibold tracking-tight">
                    See the weekly rhythm AttachMate creates
                  </h2>
                  <p className="text-base leading-7 text-muted-foreground">
                    The goal is frequency: students should come back to check
                    deadlines, update statuses, refine their CV, and keep moving.
                  </p>
                  <div className="grid gap-3">
                    {[
                      "Shortlist promising internships before they close",
                      "Convert saved roles into tracked applications in one tap",
                      "Spot weak CV sections and improve them quickly",
                      "Keep follow-ups and interview prep visible",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3 text-sm">
                        <CheckCircle2 className="size-4 text-primary" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    {
                      title: "Personalized dashboard",
                      description:
                        "Recommended internships, upcoming deadlines, and quick actions tuned to your goals.",
                    },
                    {
                      title: "Useful tracker",
                      description:
                        "Kanban and table views with notes, follow-up reminders, contacts, and dates.",
                    },
                    {
                      title: "CV score and templates",
                      description:
                        "Live preview, structured sections, and template switching for stronger first drafts.",
                    },
                    {
                      title: "Demo-ready sample data",
                      description:
                        "Realistic Zimbabwe-focused listings and believable workflow examples for presentations.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="inset-card p-5"
                    >
                      <h3 className="text-lg font-semibold tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl space-y-8">
            <div className="space-y-3">
              <p className="eyebrow-pill">Proof-style feedback</p>
              <h2 className="text-4xl font-semibold tracking-tight">
                Made to feel credible in a live demo
              </h2>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {landingContent.testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="bg-surface/88">
                  <CardContent className="space-y-5 p-6">
                    <p className="text-sm leading-7 text-muted-foreground">
                      &quot;{testimonial.quote}&quot;
                    </p>
                    <div>
                      <p className="font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 pt-4 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="surface-card-dark px-8 py-9">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="space-y-3">
                  <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-200">
                    <Sparkles className="size-3.5" />
                    {landingContent.finalCtaEyebrow}
                  </p>
                  <h2 className="text-4xl font-semibold tracking-tight">
                    {landingContent.finalCtaTitle}
                  </h2>
                  <p className="max-w-2xl text-sm leading-7 text-slate-300">
                    {landingContent.finalCtaDescription}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link href="/signup">
                      Create account
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" asChild size="lg">
                    <Link href="/dashboard">Open demo</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 bg-white/70 px-5 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <AppLogo />
          <div className="flex flex-wrap gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Log in</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Create account</Link>
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
