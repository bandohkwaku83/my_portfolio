import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeaderWithIconProps = {
  eyebrow: string;
  title: ReactNode;
  Icon: LucideIcon;
  /** Default matches Education / Toolkit headline scale. */
  titleSize?: "md" | "lg";
  titleAs?: "h2" | "h3";
  className?: string;
};

const titleSizeClasses = {
  md: "mt-2 text-2xl font-semibold tracking-tight text-foreground md:text-3xl",
  lg: "mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl",
} as const;

export function SectionHeaderWithIcon({
  eyebrow,
  title,
  Icon,
  titleSize = "md",
  titleAs = "h2",
  className,
}: SectionHeaderWithIconProps) {
  const TitleTag = titleAs;

  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-muted-foreground">
          {eyebrow}
        </p>
        <TitleTag className={titleSizeClasses[titleSize]}>{title}</TitleTag>
      </div>
      <div
        className="hidden rounded-2xl border border-foreground/12 bg-accent/50 p-3 sm:block"
        aria-hidden
      >
        <Icon className="size-7 text-foreground" strokeWidth={1.5} />
      </div>
    </div>
  );
}
