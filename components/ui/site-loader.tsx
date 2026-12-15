"use client";

import { motion } from "framer-motion";

export function SiteLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-background"
    >
      <div className="site-loader-perspective flex flex-col items-center gap-8">
        <span className="site-loader-cube" aria-hidden />
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-muted-foreground">Loading portfolio</p>
      </div>
    </motion.div>
  );
}
