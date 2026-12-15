"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Briefcase, GraduationCap, Network, Smartphone, type LucideIcon } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { SectionHeaderWithIcon } from "@/components/section-header-with-icon";
import { experiences, type Experience } from "@/lib/data";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/motion-prefs";

gsap.registerPlugin(ScrollTrigger);

const LIST_ICONS: Record<Experience["listIcon"], LucideIcon> = {
  briefcase: Briefcase,
  smartphone: Smartphone,
  graduation: GraduationCap,
  network: Network,
};

export function ExperienceSection() {
  const [active, setActive] = useState(0);
  const current = experiences[active];
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = root.querySelectorAll<HTMLElement>("[data-experience-reveal]");
      if (items.length === 0) return;
      gsap.set(items, { opacity: 0, y: 32 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 76%",
          toggleActions: "play none none none",
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="overflow-hidden px-6 py-20 md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div data-experience-reveal>
          <SectionHeaderWithIcon
            className="mb-4"
            eyebrow="Experience"
            title="Work experience"
            Icon={Briefcase}
            titleSize="lg"
          />
          <p className="mb-8 max-w-md text-sm leading-relaxed text-muted-foreground">
            Choose a role to see how I contributed
          </p>
        </div>

        <div
          data-experience-reveal
          className="rounded-[2rem] border border-foreground/10 bg-accent p-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)] md:p-10 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-14 xl:grid-cols-[minmax(0,420px)_1fr]">
            <div className="flex flex-col gap-3">
              {experiences.map((item, index) => {
                const ListIcon = LIST_ICONS[item.listIcon];
                const isActive = index === active;
                return (
                  <button
                    key={item.listLabel}
                    type="button"
                    onClick={() => setActive(index)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-[background-color,border-color,box-shadow,color]",
                      isActive
                        ? "border-transparent bg-foreground text-background shadow-[0_16px_36px_rgba(0,0,0,0.2)]"
                        : "border-foreground/12 bg-background text-foreground hover:border-accent hover:shadow-sm",
                    )}
                  >
                    <ListIcon
                      className={cn(
                        "size-[22px] shrink-0",
                        isActive ? "text-background" : "text-foreground",
                      )}
                      strokeWidth={1.65}
                      aria-hidden
                    />
                    {isActive ? (
                      <span
                        className="h-0 w-0 shrink-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-accent"
                        aria-hidden
                      />
                    ) : null}
                    <span className="min-w-0 flex-1 text-sm font-semibold leading-snug">
                      {item.listLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex min-w-0 flex-col">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                <header className="mb-8">
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
                    {current.period}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    {current.role}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{current.company}</p>
                </header>

                <ol className="m-0 list-none overflow-hidden rounded-2xl border border-foreground/12 bg-background/95 p-0">
                  {current.highlights.map((h, index) => {
                    const isLast = index === current.highlights.length - 1;
                    return (
                      <li
                        key={h.title}
                        className={cn(
                          "flex gap-4 px-5 py-5 sm:gap-5 sm:px-6 sm:py-5",
                          !isLast && "border-b border-foreground/10",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-semibold tabular-nums",
                            "bg-accent/90 text-black",
                          )}
                          aria-hidden
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0 flex-1 pt-0.5">
                          <p className="font-semibold leading-snug text-foreground">
                            {h.title}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {h.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
