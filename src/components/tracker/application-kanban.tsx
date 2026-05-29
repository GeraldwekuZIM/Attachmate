"use client";

import {
  DndContext,
  type DragEndEvent,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { CalendarClock, GripVertical, Mail, MapPin } from "lucide-react";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { cn, formatDate } from "@/lib/utils";
import type { ApplicationStatus, TrackedApplication } from "@/types";

const statuses: ApplicationStatus[] = [
  "Interested",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

const columnAccentMap: Record<ApplicationStatus, string> = {
  Interested: "from-slate-100 to-slate-50 border-slate-200/80",
  Applied: "from-blue-100 to-blue-50 border-blue-200/80",
  Interview: "from-amber-100 to-amber-50 border-amber-200/80",
  Offer: "from-emerald-100 to-emerald-50 border-emerald-200/80",
  Rejected: "from-rose-100 to-rose-50 border-rose-200/80",
};

function TrackerCard({ application }: { application: TrackedApplication }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: application.id,
    });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Translate.toString(transform),
      }}
      className={cn(
        "rounded-[24px] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(248,251,255,0.84))] p-4 shadow-[0_22px_40px_-32px_rgba(19,33,59,0.35)] transition",
        isDragging
          ? "border-primary opacity-80 shadow-[0_28px_46px_-28px_rgba(52,89,242,0.4)]"
          : "hover:-translate-y-0.5 hover:border-primary/18",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-foreground">{application.title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{application.company}</p>
        </div>
        <button
          type="button"
          className="rounded-xl border border-border p-2 text-muted-foreground transition hover:bg-muted"
          {...listeners}
          {...attributes}
        >
          <GripVertical className="size-4" />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <StatusBadge status={application.status} />
        <Badge variant="outline">{application.source}</Badge>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <MapPin className="size-4 text-primary" />
          {application.location}
        </div>
        {application.deadline ? (
          <div className="flex items-center gap-2">
            <CalendarClock className="size-4 text-primary" />
            Deadline {formatDate(application.deadline)}
          </div>
        ) : null}
        {application.contactEmail ? (
          <div className="flex items-center gap-2">
            <Mail className="size-4 text-primary" />
            {application.contactEmail}
          </div>
        ) : null}
      </div>

      {application.notes ? (
        <p className="mt-4 rounded-2xl bg-muted/50 px-3 py-2 text-sm leading-6 text-muted-foreground">
          {application.notes}
        </p>
      ) : null}
    </div>
  );
}

function TrackerColumn({
  status,
  applications,
}: {
  status: ApplicationStatus;
  applications: TrackedApplication[];
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "rounded-[28px] border bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(255,255,255,0.48))] p-4 backdrop-blur-md transition",
        columnAccentMap[status],
        isOver && "ring-4 ring-primary/12",
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-lg font-semibold text-foreground">
            {status}
          </p>
          <p className="text-sm text-muted-foreground">
            {applications.length} application{applications.length === 1 ? "" : "s"}
          </p>
        </div>
        <div className="rounded-full border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(248,251,255,0.76))] px-3 py-1 text-xs font-semibold text-muted-foreground shadow-[0_12px_24px_-20px_rgba(19,33,59,0.24)]">
          {applications.length}
        </div>
      </div>

      <div className="space-y-3">
        {applications.map((application) => (
          <TrackerCard key={application.id} application={application} />
        ))}
        {applications.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-border/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(247,250,255,0.5))] px-4 py-8 text-center text-sm text-muted-foreground">
            Drop an application here
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function ApplicationKanban() {
  const { applications, moveApplication } = useAttachmate();

  function handleDragEnd(event: DragEndEvent) {
    const overId = event.over?.id;
    if (!overId) {
      return;
    }

    const overApplication = applications.find((item) => item.id === String(overId));
    const nextStatus = overApplication?.status ?? (String(overId) as ApplicationStatus);

    if (statuses.includes(nextStatus)) {
      moveApplication(String(event.active.id), nextStatus);
    }
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="grid gap-4 xl:grid-cols-5">
        {statuses.map((status) => (
          <TrackerColumn
            key={status}
            status={status}
            applications={applications.filter((item) => item.status === status)}
          />
        ))}
      </div>
    </DndContext>
  );
}
