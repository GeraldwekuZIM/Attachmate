import Link from "next/link";
import {
  ArrowUpRight,
  CalendarClock,
  Clock3,
  MapPin,
  WalletCards,
} from "lucide-react";
import { InternshipActionButtons } from "@/components/internships/internship-action-buttons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate, formatRelativeDeadline } from "@/lib/utils";
import type { InternshipListing } from "@/types";

interface InternshipCardProps {
  internship: InternshipListing;
}

export function InternshipCard({ internship }: InternshipCardProps) {
  return (
    <Card className="bg-surface/92">
      <CardContent className="space-y-6 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {internship.featured ? <Badge>Featured</Badge> : null}
              <Badge variant="outline">{internship.field}</Badge>
              <Badge variant="secondary">{internship.mode}</Badge>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                {internship.title}
              </h3>
              <p className="text-sm font-medium text-muted-foreground">
                {internship.company}
              </p>
            </div>
          </div>

          <div className="inset-card p-3">
            <InternshipActionButtons internship={internship} stacked />
          </div>
        </div>

        <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
          {internship.summary}
        </p>

        <div className="grid gap-3 md:grid-cols-4">
          <div className="inset-card flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground">
            <MapPin className="size-4 text-primary" />
            {internship.location}
          </div>
          <div className="inset-card flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground">
            <WalletCards className="size-4 text-primary" />
            {internship.compensation}
          </div>
          <div className="inset-card flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground">
            <Clock3 className="size-4 text-primary" />
            {internship.duration}
          </div>
          <div className="inset-card flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground">
            <CalendarClock className="size-4 text-primary" />
            {formatRelativeDeadline(internship.deadline)}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {internship.skills.slice(0, 5).map((skill) => (
            <Badge key={skill} variant="secondary">
              {skill}
            </Badge>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-4">
          <p className="text-sm text-muted-foreground">
            Deadline:{" "}
            <span className="font-medium text-foreground">
              {formatDate(internship.deadline)}
            </span>
          </p>
          <Link
            href={`/internships/${internship.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            View details
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
