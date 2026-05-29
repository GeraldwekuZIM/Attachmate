"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Globe,
  MapPin,
  TimerReset,
  WalletCards,
} from "lucide-react";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { InternshipActionButtons } from "@/components/internships/internship-action-buttons";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { isPublishedInternship } from "@/lib/cms-utils";
import { formatDate, formatRelativeDeadline } from "@/lib/utils";

export default function InternshipDetailPage() {
  const params = useParams<{ slug: string }>();
  const { internships, companies } = useAttachmate();
  const internship = internships.find(
    (listing) =>
      listing.slug === params.slug && isPublishedInternship(listing),
  );

  if (!internship) {
    return (
      <EmptyState
        icon={<BriefcaseBusiness className="size-6" />}
        title="This internship is no longer available"
        description="It may have been archived or moved out of the published feed. Browse the current listings to keep your shortlist moving."
        action={
          <Button asChild>
            <Link href="/internships">Back to internships</Link>
          </Button>
        }
      />
    );
  }

  const company = companies.find((item) => item.id === internship.companyId);
  const companyDescription =
    company?.description ??
    `${internship.company} is actively building teams that give early-career talent practical experience and mentorship.`;
  const detailHighlights = [
    {
      icon: MapPin,
      label: "Location",
      value: `${internship.location}, ${internship.country}`,
    },
    {
      icon: Clock3,
      label: "Duration",
      value: internship.duration,
    },
    {
      icon: WalletCards,
      label: "Compensation",
      value: internship.compensation,
    },
    {
      icon: TimerReset,
      label: "Deadline",
      value: formatDate(internship.deadline),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Internship details"
        title={internship.title}
        description={internship.summary}
        actions={<InternshipActionButtons internship={internship} />}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.14fr)_360px]">
        <Card className="page-backdrop bg-surface/92">
          <CardContent className="space-y-8 p-6 lg:p-8">
            <div className="flex flex-wrap gap-2">
              <Badge>{internship.field}</Badge>
              <Badge variant="secondary">{internship.mode}</Badge>
              <Badge variant="outline">{internship.compensation}</Badge>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {detailHighlights.map((item) => (
                <div key={item.label} className="inset-card p-4">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <item.icon className="size-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-foreground">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Role overview
                </h2>
                <p className="text-sm leading-7 text-muted-foreground">
                  {internship.description}
                </p>
              </div>

              <div className="inset-card p-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  <BriefcaseBusiness className="size-3.5" />
                  Why this role stands out
                </div>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  This opportunity combines real work exposure, a clear learning
                  environment, and experience that can strengthen both your CV
                  summary and interview stories.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {internship.skills.slice(0, 5).map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="inset-card p-5">
                <div className="space-y-1">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    Requirements
                  </h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    The essentials you should be ready to demonstrate clearly.
                  </p>
                </div>
                <div className="mt-5 grid gap-3 text-sm leading-6 text-muted-foreground">
                  {internship.requirements.map((requirement) => (
                    <div
                      key={requirement}
                      className="rounded-[22px] border border-border/80 bg-white/74 px-4 py-3 shadow-[0_18px_30px_-28px_rgba(19,33,59,0.35)]"
                    >
                      <div className="flex gap-3">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{requirement}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="inset-card p-5">
                <div className="space-y-1">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    Preferred qualifications
                  </h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Useful extras that can help your application rise above the
                    baseline.
                  </p>
                </div>
                <div className="mt-5 grid gap-3 text-sm leading-6 text-muted-foreground">
                  {internship.preferredQualifications.map((qualification) => (
                    <div
                      key={qualification}
                      className="rounded-[22px] border border-border/80 bg-white/74 px-4 py-3 shadow-[0_18px_30px_-28px_rgba(19,33,59,0.35)]"
                    >
                      <div className="flex gap-3">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{qualification}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="inset-card p-5">
              <div className="space-y-1">
                <h2 className="text-2xl font-semibold tracking-tight">
                  How to tailor your application
                </h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  Align your CV summary, skills, and projects to the areas this
                  internship cares about most.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {internship.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 xl:sticky xl:top-24 xl:self-start">
          <Card className="surface-card-dark">
            <CardContent className="space-y-5 p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                <TimerReset className="size-3.5" />
                Closes {formatRelativeDeadline(internship.deadline)}
              </div>

              <div className="space-y-3">
                <h2 className="text-3xl font-semibold tracking-tight text-white">
                  Ready to apply?
                </h2>
                <p className="text-sm leading-6 text-slate-300">
                  Open the employer link when your CV is tailored, or save this
                  role first so you can compare it against the rest of your
                  shortlist.
                </p>
              </div>

              <div className="grid gap-3">
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-3 text-sm text-slate-200">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Mode
                  </span>
                  <span className="mt-2 block font-semibold">{internship.mode}</span>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-3 text-sm text-slate-200">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Compensation
                  </span>
                  <span className="mt-2 block font-semibold">
                    {internship.compensation}
                  </span>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-3 text-sm text-slate-200">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Application deadline
                  </span>
                  <span className="mt-2 block font-semibold">
                    {formatDate(internship.deadline)}
                  </span>
                </div>
              </div>

              <Button asChild size="lg" className="w-full">
                <a
                  href={internship.applicationUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open application link
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
              <p className="text-xs leading-6 text-slate-400">
                Save or track the role first if you want reminders, notes, and
                a clearer follow-up trail.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-surface/92">
            <CardHeader className="space-y-1">
              <CardTitle>Best next step</CardTitle>
              <CardDescription>
                Keep your application focused and easier to finish.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="inset-card p-4 text-sm leading-6 text-muted-foreground">
                Add this role to your tracker if you are not ready to apply
                today. That gives you a cleaner place to save notes and follow
                up before the deadline.
              </div>
              <div className="inset-card p-4 text-sm leading-6 text-muted-foreground">
                If you already have relevant projects or coursework, bring them
                up early in your CV summary and projects section so the match is
                obvious.
              </div>
            </CardContent>
          </Card>

          <Card className="bg-surface/92">
            <CardHeader className="space-y-1">
              <CardTitle>Company snapshot</CardTitle>
              <CardDescription>
                Know who you are applying to before you click away.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="inset-card p-5">
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {internship.company}
                </p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {companyDescription}
                </p>
              </div>
              <div className="grid gap-3 text-sm text-muted-foreground">
                <div className="inset-card flex items-center gap-3 px-4 py-3">
                  <MapPin className="size-4 text-primary" />
                  {company?.location ?? `${internship.location}, ${internship.country}`}
                </div>
                <a
                  href={company?.website ?? internship.applicationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inset-card flex items-center gap-3 px-4 py-3 transition hover:-translate-y-0.5 hover:text-foreground"
                >
                  <Globe className="size-4 text-primary" />
                  {company?.website ?? internship.applicationUrl}
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
