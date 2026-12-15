"use client";

import Link from "next/link";
import { ArrowLeft, LayoutTemplate } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

import { SectionBackdrop } from "@/components/section-backdrop";
import { ProjectCard } from "@/components/project-card";
import { SectionHeaderWithIcon } from "@/components/section-header-with-icon";
import { projects } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/motion-prefs";

export function MoreProjectsContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const back = root.querySelector("[data-more-back]");
      const header = root.querySelector("[data-more-projects-header]");
      const cards = gsap.utils.toArray<Element>(root.querySelectorAll(".project-card"));
      const targets = [back, header, ...cards].filter((el): el is Element => el !== null);
      if (targets.length === 0) return;

      gsap.fromTo(
        targets,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.085,
          ease: "power3.out",
          delay: 0.08,
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="section-shell section-shell--canvas relative min-h-screen">
      <SectionBackdrop variant="texture" />
      <div ref={rootRef} className="relative z-10 mx-auto max-w-6xl px-6 pb-28 pt-20 md:px-12 md:pt-24">
        <Link
          data-more-back
          href="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-black transition hover:text-muted-foreground"
        >
          <ArrowLeft size={18} aria-hidden />
          Back to portfolio
        </Link>

        <div data-more-projects-header>
          <SectionHeaderWithIcon
            className="mb-10"
            eyebrow="All projects"
            title="Products and platforms I’ve helped design and build."
            Icon={LayoutTemplate}
          />
        </div>

        {projects.length === 0 ? (
          <p className="text-muted-foreground">No projects to show yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
