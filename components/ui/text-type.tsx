"use client";

import { useEffect, useMemo, useState } from "react";

type TextTypeProps = {
  text?: string[];
  texts?: string[];
  typingSpeed?: number;
  pauseDuration?: number;
  showCursor?: boolean;
  cursorCharacter?: string;
  deletingSpeed?: number;
  variableSpeedEnabled?: boolean;
  variableSpeedMin?: number;
  variableSpeedMax?: number;
  cursorBlinkDuration?: number;
  className?: string;
};

function getRandomSpeed(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function TextType({
  text,
  texts,
  typingSpeed = 75,
  pauseDuration = 1500,
  showCursor = true,
  cursorCharacter = "_",
  deletingSpeed = 50,
  variableSpeedEnabled = false,
  variableSpeedMin = 60,
  variableSpeedMax = 120,
  cursorBlinkDuration = 0.5,
  className,
}: TextTypeProps) {
  const phrases = useMemo(() => (texts && texts.length > 0 ? texts : text ?? []), [text, texts]);
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (phrases.length === 0) return;

    const current = phrases[index % phrases.length] ?? "";
    const completedTyping = !deleting && display === current;

    if (completedTyping) {
      const pause = window.setTimeout(() => setDeleting(true), pauseDuration);
      return () => window.clearTimeout(pause);
    }

    const speed = deleting
      ? deletingSpeed
      : variableSpeedEnabled
        ? getRandomSpeed(variableSpeedMin, variableSpeedMax)
        : typingSpeed;

    const timer = window.setTimeout(() => {
      if (deleting) {
        setDisplay((prev) => {
          if (prev.length <= 1) {
            setDeleting(false);
            setIndex((value) => (value + 1) % phrases.length);
            return "";
          }

          return prev.slice(0, -1);
        });
      } else {
        setDisplay(current.slice(0, display.length + 1));
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [
    deleting,
    deletingSpeed,
    display,
    index,
    pauseDuration,
    phrases,
    typingSpeed,
    variableSpeedEnabled,
    variableSpeedMax,
    variableSpeedMin,
  ]);

  if (phrases.length === 0) return null;

  return (
    <span className={className}>
      {display}
      {showCursor ? (
        <span
          aria-hidden
          className="inline-block"
          style={{ animation: `blink ${cursorBlinkDuration}s step-end infinite` }}
        >
          {cursorCharacter}
        </span>
      ) : null}
      <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
    </span>
  );
}
