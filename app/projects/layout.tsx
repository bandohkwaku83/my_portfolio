import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All projects | Kwaku Bandoh Amankwah",
  description:
    "Full list of case studies and products — health platforms, mobile apps, recruitment, and design work.",
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
