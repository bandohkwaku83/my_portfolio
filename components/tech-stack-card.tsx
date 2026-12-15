"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { cn } from "@/lib/utils";

type SimpleIcon = { kind: "simple"; slug: string; hex: string; title: string };
type HostedIcon = { kind: "hosted"; src: string; title: string };

type BrandIcon = SimpleIcon | HostedIcon;

type TechPill = {
  label: string;
  icon: BrandIcon;
};

type TechGroup = {
  id: string;
  title: string;
  blurb: string;
  pills: TechPill[];
};

const GROUPS: TechGroup[] = [
  {
    id: "application",
    title: "Application stack",
    blurb: "Frameworks I use to ship web and mobile products.",
    pills: [
      { label: "React", icon: { kind: "simple", slug: "react", hex: "61DAFB", title: "React" } },
      { label: "Next.js", icon: { kind: "simple", slug: "nextdotjs", hex: "000000", title: "Next.js" } },
      { label: "Flutter", icon: { kind: "simple", slug: "flutter", hex: "02569B", title: "Flutter" } },
    ],
  },
  {
    id: "interface",
    title: "Interface layer",
    blurb: "Styling systems and product design tooling.",
    pills: [
      { label: "Tailwind", icon: { kind: "simple", slug: "tailwindcss", hex: "06B6D4", title: "Tailwind CSS" } },
      { label: "HTML5", icon: { kind: "simple", slug: "html5", hex: "E34F26", title: "HTML5" } },
      { label: "CSS", icon: { kind: "simple", slug: "css", hex: "663399", title: "CSS" } },
      {
        label: "Figma",
        icon: {
          kind: "hosted",
          src: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
          title: "Figma",
        },
      },
    ],
  },
  {
    id: "data",
    title: "Data & platforms",
    blurb: "Persistence, realtime features, and content systems.",
    pills: [
      { label: "MongoDB", icon: { kind: "simple", slug: "mongodb", hex: "47A248", title: "MongoDB" } },
      {
        label: "Firebase",
        icon: {
          kind: "hosted",
          src: "https://cdn-1.webcatalog.io/catalog/firebase/firebase-icon-filled-256.png?v=1715918747981",
          title: "Firebase",
        },
      },
      { label: "WordPress", icon: { kind: "simple", slug: "wordpress", hex: "21759B", title: "WordPress" } },
    ],
  },
  {
    id: "workflow",
    title: "Workflow & creative",
    blurb: "Collaboration, version control, and visual production.",
    pills: [
      { label: "GitHub", icon: { kind: "simple", slug: "github", hex: "181717", title: "GitHub" } },
      { label: "GitLab", icon: { kind: "simple", slug: "gitlab", hex: "FC6D26", title: "GitLab" } },
      {
        label: "Photoshop",
        icon: {
          kind: "hosted",
          src: "https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg",
          title: "Adobe Photoshop",
        },
      },
    ],
  },
];

function BrandImage({ icon, size = "md" }: { icon: BrandIcon; size?: "sm" | "md" }) {
  const px = size === "sm" ? 22 : 32;
  const cls = size === "sm" ? "size-[22px]" : "size-8";

  if (icon.kind === "hosted") {
    return (
      <Image
        src={icon.src}
        alt=""
        width={px}
        height={px}
        unoptimized
        aria-hidden
        className={cn(cls, "shrink-0 object-contain")}
      />
    );
  }

  const src = `https://cdn.simpleicons.org/${icon.slug}/${icon.hex}`;

  return (
    <Image
      src={src}
      alt=""
      width={px}
      height={px}
      unoptimized
      aria-hidden
      className={cn(cls, "shrink-0 object-contain")}
    />
  );
}

function TechPillChip({ pill }: { pill: TechPill }) {
  return (
    <span
      className="group inline-flex items-center gap-2.5 rounded-lg border border-foreground/12 bg-background/95 py-2 pl-2.5 pr-4 text-sm font-medium text-black transition duration-200 hover:-translate-y-0.5 hover:border-accent"
      title={pill.icon.title}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/30 ring-1 ring-foreground/10">
        <BrandImage icon={pill.icon} size="sm" />
      </span>
      {pill.label}
    </span>
  );
}

export function TechStackCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
      className="overflow-hidden rounded-[28px] border border-foreground/12 bg-gradient-to-br from-background via-background to-accent/35 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.07)] backdrop-blur-xl md:p-9"
    >
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {GROUPS.map((group, groupIndex) => (
          <motion.section
            key={group.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: groupIndex * 0.05 }}
            className="relative rounded-2xl border border-foreground/10 bg-background/70 p-5"
            aria-labelledby={`tech-group-${group.id}`}
          >
            <div className="mb-4">
              <h4
                id={`tech-group-${group.id}`}
                className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground"
              >
                {group.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{group.blurb}</p>
            </div>
            <ul className="flex list-none flex-wrap gap-2.5">
              {group.pills.map((pill) => (
                <li key={pill.label}>
                  <TechPillChip pill={pill} />
                </li>
              ))}
            </ul>
          </motion.section>
        ))}
      </div>
    </motion.div>
  );
}
