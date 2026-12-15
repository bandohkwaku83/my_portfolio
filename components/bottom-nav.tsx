"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, House, Mail, UserRound, Wrench } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const navItems = [
  { id: "home", label: "Home", icon: House },
  { id: "about", label: "About", icon: UserRound },
  { id: "projects", label: "Projects", icon: BriefcaseBusiness },
  { id: "experience", label: "Experience", icon: Wrench },
  { id: "contact", label: "Contact", icon: Mail },
];

export function BottomNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActive(visible.target.id);
        }
      },
      { threshold: [0.35, 0.6, 0.8] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4"
    >
      <div className="liquid-glass-nav flex items-center gap-1.5 rounded-3xl p-2.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              className={cn(
                "relative z-10 inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-white/65 transition hover:text-white",
                isActive && "text-white",
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="active-nav-pill"
                  className="liquid-glass-nav-pill absolute inset-0 rounded-xl"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                />
              ) : null}
              <span className="relative z-10 flex items-center gap-2">
                <Icon size={18} />
                {isActive ? <span className="text-sm font-semibold uppercase">{item.label}</span> : null}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
