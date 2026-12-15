"use client";

import { ArrowRight, Mail, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import Link from "next/link";

import { SectionBackdrop } from "@/components/section-backdrop";
import { buttonVariants } from "@/components/ui/button";
import TextType from "@/components/ui/text-type";
import { cn } from "@/lib/utils";
import { profile } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/motion-prefs";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-kicker", { y: 22, opacity: 0, duration: 0.65 })
        .from(
          ".hero-title-line",
          { y: 52, opacity: 0, duration: 0.9, ease: "power4.out" },
          "-=0.4",
        )
        .from(
          ".hero-title-accent",
          { y: 40, opacity: 0, scale: 0.9, duration: 0.8, ease: "back.out(1.5)" },
          "-=0.6",
        )
        .from(".hero-tagline", { y: 18, opacity: 0, duration: 0.55 }, "-=0.5")
        .from(".hero-meta", { x: -14, opacity: 0, duration: 0.45 }, "-=0.4")
        .from(
          ".hero-chip",
          {
            y: 14,
            opacity: 0,
            scale: 0.86,
            duration: 0.42,
            stagger: 0.08,
            ease: "back.out(1.3)",
          },
          "-=0.32",
        )
        .from(".hero-cta-group", { y: 20, opacity: 0, duration: 0.55 }, "-=0.22")
        .from(
          ".hero-portrait",
          { y: 36, opacity: 0, scale: 0.96, duration: 0.95, ease: "power3.out" },
          "-=0.7",
        )
        .from(".hero-scroll-hint", { opacity: 0, y: 10, duration: 0.5 }, "-=0.35");
    }, ref);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const portrait = ref.current.querySelector<HTMLElement>(".hero-portrait");
    if (!portrait) return;
    const tween = gsap.to(portrait, {
      y: 8,
      duration: 4.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    return () => {
      tween.kill();
    };
  }, []);

  const [headlineLead, headlineAccent] = (() => {
    const words = profile.headline.trim().split(/\s+/);
    if (words.length < 2) return [profile.headline, ""];
    const accent = words.pop() ?? "";
    return [words.join(" "), accent];
  })();

  return (
    <section
      ref={ref}
      id="home"
      className="section-shell flex min-h-[92svh] items-center justify-center overflow-x-hidden px-4 py-12 sm:min-h-[94svh] sm:px-6 sm:py-14 md:min-h-screen md:px-12 md:py-16"
    >
      <div className="hero-mesh" aria-hidden />
      <SectionBackdrop variant="hero" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.9fr] lg:gap-14">
        <div className="max-w-xl justify-self-center text-center lg:max-w-none lg:justify-self-start lg:text-left">
        <p className="hero-kicker mb-4 text-base font-medium tracking-wide text-muted-foreground sm:text-lg">
          <TextType
            text={[`Hi, I'm ${profile.shortName}`]}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor
            cursorCharacter="|"
            deletingSpeed={50}
            variableSpeedEnabled={false}
            variableSpeedMin={60}
            variableSpeedMax={120}
            cursorBlinkDuration={0.5}
          />
        </p>

        <h1 className="hero-title text-balance font-bold leading-[1.02] tracking-[-0.03em] text-foreground text-[clamp(2.4rem,6.5vw,4.75rem)]">
          <span className="hero-title-line block">{headlineLead}</span>
          {headlineAccent ? (
            <span className="hero-title-accent mt-1 block text-brand">{headlineAccent}</span>
          ) : null}
        </h1>

        <p className="hero-tagline mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
          {profile.heroTagline}
        </p>

        <p className="hero-meta mt-5 inline-flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground lg:justify-start">
          <MapPin className="hero-meta-icon size-4 shrink-0 text-brand" aria-hidden />
          <span>{profile.location}</span>
        </p>

        <ul
          className="hero-chips mt-7 flex flex-wrap justify-center gap-2 lg:justify-start"
          aria-label="Services"
        >
          {profile.heroHighlights.map((label) => (
            <li key={label}>
              <span className="hero-chip">{label}</span>
            </li>
          ))}
        </ul>

        <div className="hero-cta-group mx-auto mt-8 lg:mx-0">
          <Link
            href="#projects"
            className={cn(
              buttonVariants({ size: "lg" }),
              "hero-cta inline-flex w-full items-center justify-center gap-2 sm:w-auto",
            )}
          >
            View projects <ArrowRight size={16} className="hero-cta-arrow" aria-hidden />
          </Link>
          <Link
            href="#contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "hero-cta-secondary inline-flex w-full items-center justify-center gap-2 border-transparent bg-transparent shadow-none hover:bg-accent/35 sm:w-auto",
            )}
          >
            Get in touch <Mail size={16} className="hero-cta-icon" aria-hidden />
          </Link>
        </div>
        </div>

        <div className="hero-portrait mx-auto w-full max-w-[340px] lg:max-w-[440px] lg:justify-self-end">
          <Image
            src={profile.photo}
            alt={profile.name}
            width={578}
            height={819}
            sizes="(max-width: 1024px) 340px, 440px"
            priority
            className="h-auto w-full"
          />
        </div>
      </div>

      <a
        href="#about"
        className="hero-scroll-hint hidden motion-safe:md:flex"
        aria-label="Scroll to about section"
      >
        Scroll
        <span aria-hidden />
      </a>
    </section>
  );
}
