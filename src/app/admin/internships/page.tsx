"use client";

import { Search, Sparkles } from "lucide-react";
import { useState } from "react";
import { CmsStatusBadge } from "@/components/cms/cms-status-badge";
import { InternshipEditor } from "@/components/cms/internship-editor";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function CmsInternshipsPage() {
  const {
    internships,
    companies,
    upsertInternship,
    duplicateInternship,
    setInternshipStatus,
  } = useAttachmate();
  const [query, setQuery] = useState("");
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [selectedInternshipId, setSelectedInternshipId] = useState<string | null>(
    internships[0]?.id ?? null,
  );

  const filteredInternships = internships.filter((internship) =>
    [internship.title, internship.company, internship.field, internship.location]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  const hasSelectedInternship = internships.some(
    (internship) => internship.id === selectedInternshipId,
  );
  const effectiveSelectedInternshipId = isCreatingNew
    ? null
    : hasSelectedInternship
      ? selectedInternshipId
      : filteredInternships[0]?.id ?? null;

  const selectedInternship = isCreatingNew
    ? undefined
    : internships.find(
        (internship) => internship.id === effectiveSelectedInternshipId,
      );
  const publishedCount = internships.filter(
    (internship) => (internship.status ?? "Published") === "Published",
  ).length;
  const featuredCount = internships.filter((internship) => internship.featured).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="CMS internships"
        title="Publish and maintain the core listings feed"
        description="This is the operational heart of AttachMate. Keep titles clear, summaries sharp, and status changes obvious."
        actions={
          <Button
            onClick={() => {
              setIsCreatingNew(true);
              setSelectedInternshipId(null);
            }}
          >
            Create new draft
          </Button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[340px_minmax(0,1fr)]">
        <div className="grid gap-4">
          <Card className="bg-surface/92">
            <CardHeader>
              <CardTitle>Inventory snapshot</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <div className="inset-card p-4">
                <p className="text-sm text-muted-foreground">All internships</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                  {internships.length}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                <div className="inset-card p-4">
                  <p className="text-sm text-muted-foreground">Published</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                    {publishedCount}
                  </p>
                </div>
                <div className="inset-card p-4">
                  <p className="text-sm text-muted-foreground">Featured</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                    {featuredCount}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-surface/92">
            <CardHeader className="space-y-3">
              <div className="space-y-1">
                <CardTitle>Listings</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Search and jump into any listing quickly.
                </p>
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="pl-10"
                  placeholder="Search titles or companies"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="grid gap-3">
              {filteredInternships.map((internship) => (
                <button
                  key={internship.id}
                  type="button"
                  onClick={() => {
                    setIsCreatingNew(false);
                    setSelectedInternshipId(internship.id);
                  }}
                  className={`inset-card text-left transition ${
                    !isCreatingNew &&
                    effectiveSelectedInternshipId === internship.id
                      ? "border-primary/30 shadow-[0_24px_40px_-30px_rgba(52,89,242,0.42)]"
                      : "hover:-translate-y-0.5"
                  }`}
                >
                  <div className="space-y-3 p-4">
                    <div className="flex flex-wrap gap-2">
                      <CmsStatusBadge
                        status={internship.status ?? "Published"}
                      />
                      {internship.featured ? <Badge>Featured</Badge> : null}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {internship.title}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {internship.company}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {internship.location} / {internship.field}
                    </p>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-surface/92">
            <CardContent className="space-y-3 p-5">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                <Sparkles className="size-4 text-primary" />
                Publishing heuristic
              </p>
              <p className="text-sm leading-6 text-muted-foreground">
                If a listing is still vague in the summary or requirements, keep
                it in draft. Publish only when a student could understand it in
                under thirty seconds.
              </p>
            </CardContent>
          </Card>
        </div>

        <InternshipEditor
          internship={selectedInternship}
          companies={companies}
          onSave={(internship) => {
            upsertInternship(internship);
            setIsCreatingNew(false);
            setSelectedInternshipId(internship.id);
          }}
          onDuplicate={duplicateInternship}
          onStatusChange={setInternshipStatus}
        />
      </div>
    </div>
  );
}
