"use client";

import { cn } from "@/lib/utils";

interface PreferenceChipGroupProps {
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}

export function PreferenceChipGroup({
  options,
  selected,
  onToggle,
}: PreferenceChipGroupProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = selected.includes(option);

        return (
          <button
            key={option}
            type="button"
            onClick={() => onToggle(option)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200",
              active
                ? "border-primary/20 bg-[linear-gradient(135deg,#3459f2,#4d7aff)] text-primary-foreground shadow-[0_18px_32px_-18px_rgba(52,89,242,0.72)] hover:-translate-y-0.5"
                : "border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(248,251,255,0.78))] text-foreground shadow-[0_16px_28px_-26px_rgba(19,33,59,0.28)] hover:-translate-y-0.5 hover:border-primary/18 hover:bg-white",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
