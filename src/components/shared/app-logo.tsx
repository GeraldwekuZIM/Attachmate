import Link from "next/link";
import { cn } from "@/lib/utils";

interface AppLogoProps {
  href?: string;
  className?: string;
}

export function AppLogo({ href = "/", className }: AppLogoProps) {
  return (
    <Link
      href={href}
      className={cn("flex items-center gap-3 text-left", className)}
    >
      <div className="flex size-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#3459f2,#4f80ff)] shadow-[0_18px_30px_-16px_rgba(52,89,242,0.95)]">
        <span className="font-display text-lg font-bold text-white">A</span>
      </div>
      <div className="space-y-0.5">
        <p className="font-display text-lg font-semibold tracking-tight text-foreground">
          AttachMate
        </p>
        <p className="text-xs text-muted-foreground">
          Internship finder and CV toolkit
        </p>
      </div>
    </Link>
  );
}
