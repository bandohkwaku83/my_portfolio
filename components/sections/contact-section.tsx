"use client";

import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { LinkedInGlyph } from "@/components/icons/linkedin-glyph";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/motion-prefs";

gsap.registerPlugin(ScrollTrigger);

type SocialLink =
  | { label: string; href: string; simpleIconSrc: string }
  | { label: string; href: string; linkedInBuiltin: true };

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = root.querySelectorAll<HTMLElement>("[data-contact-reveal]");
      if (items.length === 0) return;
      gsap.set(items, { opacity: 0, y: 28 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const socials: SocialLink[] = [
    {
      label: "GitHub",
      href: profile.github,
      simpleIconSrc: "https://cdn.simpleicons.org/github/0a0a0a",
    },
    {
      label: "X",
      href: profile.socials.x,
      simpleIconSrc: "https://cdn.simpleicons.org/x/0a0a0a",
    },
    {
      label: "WhatsApp",
      href: profile.socials.whatsapp,
      simpleIconSrc: "https://cdn.simpleicons.org/whatsapp/0a0a0a",
    },
    {
      label: "Instagram",
      href: profile.socials.instagram,
      simpleIconSrc: "https://cdn.simpleicons.org/instagram/0a0a0a",
    },
    // LinkedIn is not on Simple Icons / cdn.simpleicons.org; lucide-react@1.x has no Linkedin icon.
    {
      label: "LinkedIn",
      href: profile.socials.linkedin,
      linkedInBuiltin: true,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="overflow-hidden px-6 pb-24 pt-12 md:px-12 md:pb-28 md:pt-14"
    >
      <div className="mx-auto max-w-6xl">
        <aside className="contact-connect-card rounded-3xl border border-foreground/10 p-8 shadow-[0_24px_60px_rgba(0,0,0,0.12)] md:p-10">
          <div data-contact-reveal>
            <SectionHeading eyebrow="Contact" title="Connect with me" />
            <p className="-mt-3 text-muted-foreground">{profile.location}</p>
          </div>

          <div data-contact-reveal className="mt-7 space-y-3 text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 rounded-xl bg-brand px-4 py-3 text-white transition hover:opacity-90"
            >
              <Mail size={18} className="text-white/75" /> {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 rounded-xl bg-brand px-4 py-3 text-white transition hover:opacity-90"
            >
              <Phone size={18} className="text-white/75" /> {profile.phone}
            </a>
          </div>

          <div data-contact-reveal className="mt-7 flex flex-wrap items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-background/60 backdrop-blur-sm transition hover:bg-background/85"
                aria-label={social.label}
                title={social.label}
              >
                {"linkedInBuiltin" in social ? (
                  <LinkedInGlyph className="size-4 text-foreground" />
                ) : (
                  <Image
                    src={social.simpleIconSrc}
                    alt={social.label}
                    width={16}
                    height={16}
                    unoptimized
                  />
                )}
              </a>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
