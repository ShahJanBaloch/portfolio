import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils";

type Align = "left" | "center";

export function Section({
  id,
  className,
  children,
  labelledBy,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-24 py-16 sm:py-24", className)}
    >
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-10">
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  children,
  titleId,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: Align;
  children?: ReactNode;
  titleId?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "mb-10 sm:mb-14",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl",
      )}
    >
      <p className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-400">
        <span
          aria-hidden="true"
          className="h-px w-6 bg-current opacity-60"
        />
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <div className="mt-4 text-base leading-relaxed text-muted-foreground">
          {description}
        </div>
      ) : null}
      {children}
    </motion.div>
  );
}

export function SectionHeadingLink({ children }: { children: ReactNode }) {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:opacity-70"
    >
      {children}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}