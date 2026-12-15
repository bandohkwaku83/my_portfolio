import { cn } from "@/lib/utils";

export type SectionBackdropVariant = "hero" | "texture" | "none";

type SectionBackdropProps = {
  variant?: SectionBackdropVariant;
  className?: string;
};

export function SectionBackdrop({ variant = "none", className }: SectionBackdropProps) {
  if (variant === "none") return null;

  return (
    <div
      className={cn("section-backdrop", `section-backdrop--${variant}`, className)}
      aria-hidden
    />
  );
}
