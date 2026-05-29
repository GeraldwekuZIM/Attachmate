"use client";

import Link from "next/link";
import { BookmarkCheck, BookmarkX, Sparkles } from "lucide-react";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { InternshipCard } from "@/components/internships/internship-card";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function SavedInternshipsPage() {
  const { internships, savedInternshipIds } = useAttachmate();
  const savedInternships = internships.filter((listing) =>
    savedInternshipIds.includes(listing.id),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Saved"
        title="Your internship shortlist"
        description="Keep promising opportunities here until you are ready to compare, track, or apply."
        actions={
          <Button asChild>
            <Link href="/internships">Browse more internships</Link>
          </Button>
        }
      />
      {savedInternships.length > 0 ? (
        <>
          <Card className="page-backdrop bg-surface/92">
            <CardContent className="flex flex-col gap-5 p-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-3">
                <div className="eyebrow-pill w-fit">
                  <BookmarkCheck className="size-3.5" />
                  Your shortlist
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                    {savedInternships.length} opportunities worth revisiting
                  </h2>
                  <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
                    Keep promising internships here while you compare them, tune
                    your CV, and decide which ones deserve a place in your
                    tracker next.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="inset-card min-w-[180px] px-4 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Best use
                  </p>
                  <p className="mt-2 text-sm leading-6 text-foreground">
                    Save first, then track the roles that are truly active this
                    week.
                  </p>
                </div>
                <div className="inset-card min-w-[180px] px-4 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Badge>Compare options</Badge>
                    <Badge variant="secondary">Track the serious ones</Badge>
                  </div>
                  <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <Sparkles className="size-4 text-primary" />
                    A tighter shortlist usually leads to faster follow-through.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 xl:grid-cols-2">
            {savedInternships.map((internship) => (
              <InternshipCard key={internship.id} internship={internship} />
            ))}
          </div>
        </>
      ) : (
        <EmptyState
          icon={<BookmarkX className="size-6" />}
          title="No saved internships yet"
          description="Save roles from the internship finder so you can review them later without losing momentum."
          action={
            <Button asChild>
              <Link href="/internships">Explore internships</Link>
            </Button>
          }
        />
      )}
    </div>
  );
}
