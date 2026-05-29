"use client";

import Link from "next/link";
import { useState } from "react";
import { ClipboardList } from "lucide-react";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { ApplicationKanban } from "@/components/tracker/application-kanban";
import { ManualApplicationForm } from "@/components/tracker/manual-application-form";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDate } from "@/lib/utils";
import type { ApplicationStatus } from "@/types";

const statuses: ApplicationStatus[] = [
  "Interested",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

export default function TrackerPage() {
  const { applications, moveApplication } = useAttachmate();
  const [view, setView] = useState("kanban");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Application tracker"
        title="Manage every internship in one pipeline"
        description="Move applications between stages, keep notes and contacts visible, and make follow-ups harder to miss."
        actions={
          <Button asChild>
            <Link href="/internships">Add from internship finder</Link>
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {statuses.map((status) => {
          const count = applications.filter((application) => application.status === status)
            .length;

          return (
            <div key={status} className="inset-card px-4 py-4">
              <p className="text-sm text-muted-foreground">{status}</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                {count}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
        <Card className="bg-surface/92">
          <CardHeader className="flex flex-row items-center justify-between gap-3">
            <div className="space-y-1">
              <CardTitle>Pipeline views</CardTitle>
              <p className="text-sm text-muted-foreground">
                Use kanban to think spatially, or switch to list view for faster
                edits.
              </p>
            </div>
          </CardHeader>

          <CardContent>
            {applications.length > 0 ? (
              <Tabs value={view} onValueChange={setView}>
                <TabsList>
                  <TabsTrigger value="kanban">Kanban board</TabsTrigger>
                  <TabsTrigger value="list">List view</TabsTrigger>
                </TabsList>

                <TabsContent value="kanban">
                  <ApplicationKanban />
                </TabsContent>

                <TabsContent value="list">
                  <div className="grid gap-3">
                    {applications.map((application) => (
                      <div key={application.id} className="inset-card p-4">
                        <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr_0.7fr_0.7fr_1fr] xl:items-start">
                          <div>
                            <p className="font-semibold text-foreground">
                              {application.title}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {application.company} / {application.location}
                            </p>
                            {application.notes ? (
                              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                                {application.notes}
                              </p>
                            ) : null}
                          </div>

                          <div className="flex items-center">
                            <StatusBadge status={application.status} />
                          </div>

                          <div className="text-sm text-muted-foreground">
                            <p>Deadline</p>
                            <p className="mt-1 font-medium text-foreground">
                              {application.deadline
                                ? formatDate(application.deadline)
                                : "Not set"}
                            </p>
                          </div>

                          <div className="text-sm text-muted-foreground">
                            <p>Follow-up</p>
                            <p className="mt-1 font-medium text-foreground">
                              {application.followUpDate
                                ? formatDate(application.followUpDate)
                                : "Not set"}
                            </p>
                          </div>

                          <Select
                            value={application.status}
                            onChange={(event) =>
                              moveApplication(
                                application.id,
                                event.target.value as ApplicationStatus,
                              )
                            }
                          >
                            {statuses.map((status) => (
                              <option key={status}>{status}</option>
                            ))}
                          </Select>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            ) : (
              <EmptyState
                icon={<ClipboardList className="size-6" />}
                title="No applications tracked yet"
                description="Add an opportunity from the internship finder or create one manually to start building your pipeline."
              />
            )}
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <ManualApplicationForm />

          <Card className="bg-surface/92">
            <CardHeader>
              <CardTitle>Why this matters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="inset-card p-4 text-sm leading-6 text-muted-foreground">
                Strong applicants usually lose momentum because applications are
                scattered. A visible pipeline helps you follow up on time and
                notice where you are getting stuck.
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge>Kanban for movement</Badge>
                <Badge variant="secondary">List for quick edits</Badge>
              </div>
              <div className="inset-card p-4 text-sm leading-6 text-muted-foreground">
                Tip: use the board for movement and the list for quick status
                edits before a busy week starts.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
