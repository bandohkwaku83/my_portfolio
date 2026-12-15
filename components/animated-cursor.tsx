"use client";

import { useEffect, useState } from "react";

export function AnimatedCursor() {
  const [point, setPoint] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const update = (event: MouseEvent) => {
      setPoint({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", update);
    return () => window.removeEventListener("mousemove", update);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-40 hidden h-6 w-6 rounded-full border-2 border-black/30 bg-black/5 mix-blend-multiply transition-transform duration-150 lg:block"
      style={{ transform: `translate3d(${point.x - 12}px, ${point.y - 12}px, 0)` }}
    />
  );
}
