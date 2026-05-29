"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  FileEdit,
  LayoutTemplate,
  Sparkles,
} from "lucide-react";
import { MetricCard } from "@/components/dashboard/metric-card";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isPublishedInternship } from "@/lib/cms-utils";
import { formatDate } from "@/lib/utils";

const cmsQuickActions = [
  {
    title: "Manage internships",
    description: "Create drafts, publish roles, and keep featured listings fresh.",
    href: "/admin/internships",
    icon: <BriefcaseBusiness className="size-5" />,
  },
  {
    title: "Edit companies",
    description: "Keep employer profiles crisp and aligned with the listings feed.",
    href: "/admin/companies",
    icon: <Building2 className="size-5" />,
  },
  {
    title: "Tune landing content",
    description: "Update hero copy, proof points, and testimonials without touching code.",
    href: "/admin/content",
    icon: <LayoutTemplate className="size-5" />,
  },
];

export default function CmsOverviewPage() {
  const { internships, companies, landingContent } = useAttachmate();

  const publishedInternships = internships.filter(isPublishedInternship);
  const draftInternships = internships.filter(
    (internship) => (internship.status ?? "Published") === "Draft",
  );
  const archivedInternships = internships.filter(
    (internship) => (internship.status ?? "Published") === "Archived",
  );
  const featuredInternships = publishedInternships.filter(
    (internship) => internship.featured,
  );

  const closingSoon = [...publishedInternships]
    .sort((left, right) => left.deadline.localeCompare(right.deadline))
    .slice(0, 4);

  const recentlyTouched = [...internships]
    .sort((left, right) =>
      String(right.updatedAt ?? right.postedAt).localeCompare(
        String(left.updatedAt ?? left.postedAt),
      ),
    )
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="CMS overview"
        title="A clean control center for the content that actually matters"
        description="Keep the marketplace fresh, the landing page believable, and the company layer polished without overbuilding the admin experience."
        actions={
          <Button asChild>
            <Link href="/admin/internships">Open internships studio</Link>
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <MetricCard
          label="Published internships"
          value={String(publishedInternships.length)}
          detail="The roles currently visible to students in the main feed."
          icon={<BriefcaseBusiness className="size-5" />}
        />
        <MetricCard
          label="Draft internships"
          value={String(draftInternships.length)}
          detail="Work-in-progress listings waiting for a final pass before publish."
          icon={<FileEdit className="size-5" />}
        />
        <MetricCard
          label="Featured roles"
          value={String(featuredInternships.length)}
          detail="Highlighted opportunities that help the demo feel actively curated."
          icon={<Sparkles className="size-5" />}
        />
        <MetricCard
          label="Companies"
          value={String(companies.length)}
          detail="Employer profiles available to support the listings feed."
          icon={<Building2 className="size-5" />}
        />
        <MetricCard
          label="Testimonials"
          value={String(landingContent.testimonials.length)}
          detail="Proof-style quotes currently shaping the public-facing story."
          icon={<LayoutTemplate className="size-5" />}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.02fr_0.98fr]">
        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle>Quick action lanes</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            {cmsQuickActions.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inset-card flex flex-col gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-[0_24px_44px_-32px_rgba(19,33,59,0.34)]"
              >
                <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <p className="text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Open lane
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle>Content health snapshot</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="inset-card p-4">
              <p className="text-sm text-muted-foreground">Landing metrics</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                {landingContent.metrics.length}
              </p>
            </div>
            <div className="grid gap-3">
              <div className="inset-card p-4 text-sm leading-6 text-muted-foreground">
                Hero headline length:{" "}
                <span className="font-semibold text-foreground">
                  {landingContent.heroTitle.length} characters
                </span>
              </div>
              <div className="inset-card p-4 text-sm leading-6 text-muted-foreground">
                How-it-works steps:{" "}
                <span className="font-semibold text-foreground">
                  {landingContent.howItWorksSteps.length}
                </span>
              </div>
              <div className="inset-card p-4 text-sm leading-6 text-muted-foreground">
                Archived internships kept off the main feed:{" "}
                <span className="font-semibold text-foreground">
                  {archivedInternships.length}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card className="bg-surface/92">
          <CardHeader className="flex flex-row items-center justify-between gap-3">
            <div className="space-y-1">
              <CardTitle>Closing soon</CardTitle>
              <p className="text-sm text-muted-foreground">
                The next roles likely to need a final quality check.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
              <AlertTriangle className="size-3.5" />
              Review queue
            </div>
          </CardHeader>
          <CardContent className="grid gap-3">
            {closingSoon.map((internship) => (
              <div key={internship.id} className="inset-card p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-foreground">{internship.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {internship.company}
                    </p>
                  </div>
                  <Badge variant="secondary">
                    Deadline {formatDate(internship.deadline)}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle>Recently touched content</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {recentlyTouched.map((internship) => (
              <div key={internship.id} className="inset-card flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-semibold text-foreground">{internship.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {internship.company}
                  </p>
                </div>
                <CmsStatusDisplay status={internship.status ?? "Published"} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function CmsStatusDisplay({
  status,
}: {
  status: "Published" | "Draft" | "Archived";
}) {
  if (status === "Published") {
    return <Badge variant="success">Published</Badge>;
  }

  if (status === "Draft") {
    return <Badge variant="warning">Draft</Badge>;
  }

  return <Badge variant="outline">Archived</Badge>;
}
