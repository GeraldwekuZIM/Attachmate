"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { InternshipCard } from "@/components/internships/internship-card";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { isPublishedInternship } from "@/lib/cms-utils";
import { internshipFields, internshipLocations } from "@/lib/demo-data";
import { filterInternships } from "@/lib/recommendations";
import type { FinderFilters } from "@/types";

const initialFilters: FinderFilters = {
  query: "",
  location: "All locations",
  field: "All fields",
  compensation: "Any pay",
  mode: "Any mode",
  deadline: "Any deadline",
};

export default function InternshipsPage() {
  const { internships } = useAttachmate();
  const [filters, setFilters] = useState<FinderFilters>(initialFilters);
  const deferredQuery = useDeferredValue(filters.query);
  const publishedInternships = internships.filter(isPublishedInternship);

  const filteredInternships = useMemo(
    () =>
      filterInternships(publishedInternships, {
        ...filters,
        query: deferredQuery,
      }),
    [deferredQuery, filters, publishedInternships],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Internship finder"
        title="Browse realistic internship opportunities"
        description="Search, filter, compare deadlines, and move promising roles straight into your tracker."
        actions={
          <Button asChild>
            <Link href="/saved">View saved internships</Link>
          </Button>
        }
      />

      <Card className="bg-surface/92">
        <CardContent className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-6">
          <div className="relative xl:col-span-2">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-10"
              placeholder="Search by title, company, or keyword"
              value={filters.query}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  query: event.target.value,
                }))
              }
            />
          </div>
          <Select
            value={filters.location}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                location: event.target.value,
              }))
            }
          >
            <option>All locations</option>
            {internshipLocations.map((location) => (
              <option key={location}>{location}</option>
            ))}
          </Select>
          <Select
            value={filters.field}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                field: event.target.value,
              }))
            }
          >
            <option>All fields</option>
            {internshipFields.map((field) => (
              <option key={field}>{field}</option>
            ))}
          </Select>
          <Select
            value={filters.compensation}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                compensation: event.target.value,
              }))
            }
          >
            <option>Any pay</option>
            <option>Paid</option>
            <option>Unpaid</option>
          </Select>
          <Select
            value={filters.mode}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                mode: event.target.value,
              }))
            }
          >
            <option>Any mode</option>
            <option>Remote</option>
            <option>Hybrid</option>
            <option>On-site</option>
          </Select>
          <Select
            value={filters.deadline}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                deadline: event.target.value,
              }))
            }
          >
            <option>Any deadline</option>
            <option>Closing in 7 days</option>
            <option>Closing this month</option>
          </Select>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {filteredInternships.length}
          </span>{" "}
          internship{filteredInternships.length === 1 ? "" : "s"}.
        </p>
        <div className="flex flex-wrap gap-2">
          {filters.location !== "All locations" ? (
            <Badge variant="secondary">{filters.location}</Badge>
          ) : null}
          {filters.field !== "All fields" ? (
            <Badge variant="secondary">{filters.field}</Badge>
          ) : null}
          {filters.mode !== "Any mode" ? (
            <Badge variant="secondary">{filters.mode}</Badge>
          ) : null}
        </div>
      </div>

      {filteredInternships.length > 0 ? (
        <div className="grid gap-4">
          {filteredInternships.map((internship) => (
            <InternshipCard key={internship.id} internship={internship} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Search className="size-6" />}
          title="No internships match these filters"
          description="Try widening the location, field, or deadline filters to reveal more opportunities."
          action={
            <Button
              variant="outline"
              onClick={() => setFilters(initialFilters)}
            >
              Reset filters
            </Button>
          }
        />
      )}
    </div>
  );
}
