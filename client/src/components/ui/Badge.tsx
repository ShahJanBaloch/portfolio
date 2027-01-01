import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils";

export function TechBadge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border/70 bg-secondary/60 px-2 py-1 text-xs font-medium text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function StatusDot({
  className,
}: {
  className?: string;
}) {
  return (
    <span
      className={cn("relative flex h-2 w-2", className)}
      role="status"
      aria-label="Available"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-500 opacity-60" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
    </span>
  );
}

export function IconBadge({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary/60",
        className,
      )}
    >
      <Icon className="h-4 w-4 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
    </span>
  );
}