"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { AnimatedCursor } from "@/components/animated-cursor";
import { BottomNav } from "@/components/bottom-nav";
import { FlowBridge } from "@/components/flow-bridge";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SiteLoader } from "@/components/ui/site-loader";
import { useLenis } from "@/hooks/use-lenis";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioShell() {
  useLenis();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const startedAt = Date.now();
    const minimumDuration = 3000;

    const finishLoading = () => {
      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, minimumDuration - elapsed);
      window.setTimeout(() => setIsLoading(false), remaining);
    };

    if (document.readyState === "complete") {
      finishLoading();
      return;
    }

    window.addEventListener("load", finishLoading, { once: true });
    return () => window.removeEventListener("load", finishLoading);
  }, []);

  return (
    <>
      <AnimatedCursor />
      <BottomNav />
      <AnimatePresence>{isLoading ? <SiteLoader /> : null}</AnimatePresence>

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden bg-background pb-24"
      >
        <HeroSection />
        <FlowBridge variant="hero-to-canvas" />
        <AboutSection />
        <ProjectsSection />
        <FlowBridge variant="canvas-to-accent" />
        <div className="accent-band">
          <ExperienceSection />
          <ContactSection />
        </div>
      </motion.main>
    </>
  );
}
