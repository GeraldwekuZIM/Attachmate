import type { CmsInternshipStatus, InternshipListing } from "@/types";

export function parseCommaSeparatedList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseLineSeparatedList(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function serializeCommaSeparatedList(values: string[]) {
  return values.join(", ");
}

export function serializeLineSeparatedList(values: string[]) {
  return values.join("\n");
}

export function getInternshipStatusVariant(status: CmsInternshipStatus) {
  switch (status) {
    case "Published":
      return "success";
    case "Draft":
      return "warning";
    case "Archived":
      return "outline";
    default:
      return "outline";
  }
}

export function isPublishedInternship(internship: InternshipListing) {
  return (internship.status ?? "Published") === "Published";
}
