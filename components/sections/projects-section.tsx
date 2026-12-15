"use client";

import { LayoutTemplate } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ProjectCard } from "@/components/project-card";
import { SectionHeaderWithIcon } from "@/components/section-header-with-icon";
import { featuredProjects, moreProjects } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/motion-prefs";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const header = root.querySelector("[data-projects-header]");
      const cta = root.querySelector("[data-projects-cta]");
      const cards = gsap.utils.toArray<Element>(root.querySelectorAll(".project-card"));
      const targets = [header, ...cards, cta].filter((el): el is Element => el !== null);
      if (targets.length === 0) return;

      gsap.set(targets, { opacity: 0, y: 48 });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.88,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 74%",
          toggleActions: "play none none none",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="projects"
      className="section-shell section-shell--canvas overflow-hidden px-6 py-20 md:px-12"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div data-projects-header>
          <SectionHeaderWithIcon
            className="mb-10"
            eyebrow="Projects"
            title="Products and platforms I’ve helped design and build."
            Icon={LayoutTemplate}
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {moreProjects.length > 0 ? (
          <div data-projects-cta className="mt-12 flex justify-center">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-lg border border-black/15 bg-background/90 px-8 py-3.5 text-sm font-semibold text-black shadow-sm transition hover:border-accent hover:bg-accent/50"
            >
              See more
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
