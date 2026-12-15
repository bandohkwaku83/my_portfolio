"use client";

import { motion } from "framer-motion";
import { GraduationCap, Layers, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { SectionHeading } from "@/components/section-heading";
import { SectionHeaderWithIcon } from "@/components/section-header-with-icon";
import { TechStackCard } from "@/components/tech-stack-card";
import { education, profile } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/motion-prefs";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = root.querySelectorAll<HTMLElement>("[data-about-reveal]");
      if (items.length === 0) return;
      gsap.set(items, { opacity: 0, y: 36 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-shell section-shell--canvas overflow-hidden px-6 py-20 md:px-12"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)] lg:gap-14 lg:items-start">
          <div data-about-reveal>
            <SectionHeading
              eyebrow="About"
              title={`${profile.name} — ${profile.headline} & designer.`}
            />
            <div className="mt-6 max-w-2xl">
              <p className="text-base leading-[1.7] text-foreground md:text-lg">
                {profile.summary}
              </p>
            </div>
          </div>

          <aside
            data-about-reveal
            className="glass-panel relative overflow-hidden rounded-2xl border border-foreground/12 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.06)]"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/40 blur-2xl" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              At a glance
            </p>
            <p className="mt-4 text-sm font-semibold text-foreground">{profile.headline}</p>
            <div className="mt-5 flex items-start gap-2.5 border-t border-foreground/12 pt-5">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-foreground"
                strokeWidth={1.75}
                aria-hidden
              />
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Based in
                </p>
                <p className="mt-0.5 text-sm font-medium text-foreground">{profile.location}</p>
              </div>
            </div>
          </aside>
        </div>

        <div
          data-about-reveal
          className="mt-16 border-t border-foreground/12 pt-14 md:mt-20 md:pt-16"
        >
          <SectionHeaderWithIcon
            className="mb-6"
            eyebrow="Toolkit"
            title={<>Skills &amp; platforms</>}
            Icon={Layers}
            titleAs="h3"
          />
          <TechStackCard />
        </div>

        <div
          data-about-reveal
          className="mt-16 border-t border-foreground/12 pt-14 md:mt-20 md:pt-16"
        >
          <SectionHeaderWithIcon
            className="mb-6"
            eyebrow="Education"
            title="Academic background"
            Icon={GraduationCap}
            titleAs="h3"
          />

          <ul className="space-y-0">
            {education.map((item, index) => {
              const isLast = index === education.length - 1;
              return (
                <motion.li
                  key={item.school}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-stretch gap-4 md:gap-5"
                >
                  <div className="flex w-9 shrink-0 flex-col items-center md:w-10">
                    <span className="mt-6 flex h-3 w-3 shrink-0 rounded-full bg-foreground ring-4 ring-accent/80 md:mt-7" />
                    {!isLast ? (
                      <span className="mt-2 w-px flex-1 min-h-10 bg-gradient-to-b from-accent/60 to-foreground/15" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1 rounded-2xl border border-foreground/12 bg-background/90 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] md:p-6">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-foreground">{item.credential}</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {item.school}
                        </p>
                      </div>
                      <span className="inline-flex w-fit shrink-0 rounded-xl bg-accent/90 px-3 py-1.5 text-xs font-semibold tabular-nums text-black">
                        {item.period}
                      </span>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
