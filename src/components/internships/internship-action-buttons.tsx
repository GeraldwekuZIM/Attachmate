"use client";

import { Bookmark, BookmarkCheck, PlusCircle } from "lucide-react";
import { useAttachmate } from "@/components/providers/attachmate-provider";
import { Button } from "@/components/ui/button";
import type { InternshipListing } from "@/types";

interface InternshipActionButtonsProps {
  internship: InternshipListing;
  stacked?: boolean;
}

export function InternshipActionButtons({
  internship,
  stacked = false,
}: InternshipActionButtonsProps) {
  const { savedInternshipIds, toggleSavedInternship, trackInternship } =
    useAttachmate();
  const isSaved = savedInternshipIds.includes(internship.id);

  return (
    <div className={stacked ? "grid gap-3" : "flex flex-wrap gap-3"}>
      <Button
        variant={isSaved ? "secondary" : "outline"}
        onClick={() => toggleSavedInternship(internship.id)}
      >
        {isSaved ? (
          <BookmarkCheck className="size-4" />
        ) : (
          <Bookmark className="size-4" />
        )}
        {isSaved ? "Saved" : "Save internship"}
      </Button>
      <Button variant="default" onClick={() => trackInternship(internship)}>
        <PlusCircle className="size-4" />
        Add to tracker
      </Button>
    </div>
  );
}
