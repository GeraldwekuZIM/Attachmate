"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BriefcaseBusiness,
  CalendarRange,
  ClipboardList,
  FileBadge2,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isPublishedInternship } from "@/lib/cms-utils";
import { Progress } from "@/components/ui/progress";
import { getCvCompletionScore, getCvSuggestions } from "@/lib/cv-utils";
import { getRecommendedInternships } from "@/lib/recommendations";
import { formatDate, formatRelativeDeadline } from "@/lib/utils";

const quickActions = [
  {
    label: "Browse internships",
    href: "/internships",
    icon: <BriefcaseBusiness className="size-4" />,
  },
  {
    label: "Build CV",
    href: "/cv-builder",
    icon: <FileBadge2 className="size-4" />,
  },
  {
    label: "Track application",
    href: "/tracker",
    icon: <ClipboardList className="size-4" />,
  },
  {
    label: "Edit profile",
    href: "/profile",
    icon: <UserRound className="size-4" />,
  },
];

export default function DashboardPage() {
  const { profile, internships, savedInternshipIds, applications, cv, activities } =
    useAttachmate();
  const publishedInternships = internships.filter(isPublishedInternship);
  const recommended = getRecommendedInternships(profile, publishedInternships, 4);
  const cvScore = getCvCompletionScore(cv);
  const cvSuggestions = getCvSuggestions(cv).slice(0, 3);
  const leadingField = profile.preferredFields[0] ?? "your preferred field";

  const upcomingDeadlines = [...applications]
    .filter((application) => application.deadline || application.followUpDate)
    .sort((left, right) =>
      String(left.deadline ?? left.followUpDate).localeCompare(
        String(right.deadline ?? right.followUpDate),
      ),
    )
    .slice(0, 5);

  const savedListings = internships.filter((listing) =>
    savedInternshipIds.includes(listing.id),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dashboard"
        title={`Welcome back, ${profile.fullName.split(" ")[0]}`}
        description="Your personalized home base for finding internships, following up on opportunities, and keeping your CV strong."
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/internships">Browse internships</Link>
            </Button>
            <Button asChild>
              <Link href="/cv-builder">Open CV builder</Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="surface-card-dark px-6 py-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-200">
                <Sparkles className="size-3.5" />
                Personalized focus
              </p>
              <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-white">
                Roles in {profile.preferredLocation} and {leadingField} are
                leading your queue
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-slate-300">
                Your recommendations are using preferred fields, location,
                graduation year, and skill tags from your profile.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-white/5 px-4 py-4 text-sm">
                <p className="text-slate-400">Top field</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {leadingField}
                </p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/5 px-4 py-4 text-sm">
                <p className="text-slate-400">Preferred location</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {profile.preferredLocation}
                </p>
              </div>
            </div>
          </div>
        </div>

        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="inset-card flex items-center justify-between gap-3 px-4 py-4 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:shadow-[0_24px_44px_-32px_rgba(19,33,59,0.34)]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    {action.icon}
                  </span>
                  {action.label}
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground" />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <MetricCard
          label="Recommended internships"
          value={String(recommended.length)}
          detail="Roles aligned to your field, location, and skill mix."
          icon={<BriefcaseBusiness className="size-5" />}
        />
        <MetricCard
          label="Saved internships"
          value={String(savedInternshipIds.length)}
          detail="Your shortlist is ready whenever you want to compare options."
          icon={<Bookmark className="size-5" />}
        />
        <MetricCard
          label="Tracked applications"
          value={String(applications.length)}
          detail="Every status change stays visible and organized."
          icon={<ClipboardList className="size-5" />}
        />
        <MetricCard
          label="Upcoming deadlines"
          value={String(upcomingDeadlines.length)}
          detail="Keep interviews, follow-ups, and applications on schedule."
          icon={<CalendarRange className="size-5" />}
        />
        <MetricCard
          label="CV strength score"
          value={`${cvScore}%`}
          detail="A live indicator based on structure, evidence, and completeness."
          icon={<FileBadge2 className="size-5" />}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.12fr_0.88fr]">
        <Card className="bg-surface/92">
          <CardHeader className="flex flex-row items-center justify-between gap-3">
            <div className="space-y-1">
              <CardTitle>Recommended internships</CardTitle>
              <p className="text-sm text-muted-foreground">
                Matched to your profile preferences and skills.
              </p>
            </div>
            <Button variant="ghost" asChild>
              <Link href="/internships">
                See all
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {recommended.map((internship) => (
              <div key={internship.id} className="inset-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      <Badge>{internship.field}</Badge>
                      <Badge variant="secondary">{internship.mode}</Badge>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">
                        {internship.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {internship.company} / {internship.location}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" asChild>
                    <Link href={`/internships/${internship.slug}`}>View role</Link>
                  </Button>
                </div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {internship.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {internship.skills.slice(0, 4).map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card className="bg-surface/92">
            <CardHeader>
              <CardTitle>CV progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="inset-card p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Completion score</span>
                  <span className="font-semibold text-foreground">{cvScore}%</span>
                </div>
                <Progress value={cvScore} className="mt-3" />
              </div>
              <div className="grid gap-3">
                {cvSuggestions.map((suggestion) => (
                  <div
                    key={suggestion}
                    className="inset-card px-4 py-3 text-sm leading-6 text-muted-foreground"
                  >
                    {suggestion}
                  </div>
                ))}
              </div>
              <Button variant="outline" asChild>
                <Link href="/cv-builder">Improve CV</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-surface/92">
            <CardHeader className="flex flex-row items-center justify-between gap-3">
              <div className="space-y-1">
                <CardTitle>Recent activity</CardTitle>
                <p className="text-sm text-muted-foreground">
                  The latest movement across your saved roles, tracker, and CV.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Sparkles className="size-3.5" />
                Staying on top
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {activities.map((activity) => (
                <div key={activity.id} className="inset-card p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-foreground">{activity.title}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {formatRelativeDeadline(activity.timestamp)}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {activity.detail}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle>Upcoming deadlines and follow-ups</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingDeadlines.map((item) => (
              <div key={item.id} className="inset-card flex flex-col gap-3 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.company}</p>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  {item.deadline ? (
                    <span>Deadline: {formatDate(item.deadline)}</span>
                  ) : null}
                  {item.followUpDate ? (
                    <span>Follow up: {formatDate(item.followUpDate)}</span>
                  ) : null}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-surface/92">
          <CardHeader>
            <CardTitle>Saved shortlist snapshot</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="inset-card p-4">
              <p className="text-sm text-muted-foreground">Saved internships</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                {savedInternshipIds.length}
              </p>
            </div>

            {savedListings.length > 0 ? (
              <div className="grid gap-3">
                {savedListings.slice(0, 3).map((listing) => (
                  <div key={listing.id} className="inset-card p-4">
                    <p className="font-semibold text-foreground">{listing.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {listing.company}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {listing.location} / {formatDate(listing.deadline)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="inset-card border-dashed p-4 text-sm leading-6 text-muted-foreground">
                Save promising internships from the finder to keep your shortlist
                visible here.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
