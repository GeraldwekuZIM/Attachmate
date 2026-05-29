import { type ClassValue, clsx } from "clsx";
import { format, formatDistanceToNowStrict, isPast, parseISO } from "date-fns";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string, dateFormat = "MMM d, yyyy") {
  return format(parseISO(date), dateFormat);
}

export function formatRelativeDeadline(date: string) {
  return formatDistanceToNowStrict(parseISO(date), { addSuffix: true });
}

export function isDeadlinePassed(date: string) {
  return isPast(parseISO(date));
}

export function getInitials(value: string) {
  return value
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}
