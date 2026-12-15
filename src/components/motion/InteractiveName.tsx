"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function InteractiveName({
  name,
  baseColor = "var(--dark-foreground)",
  accentColor = "var(--accent-bright)",
  accentSuffix,
  className = "",
}: {
  name: string;
  baseColor?: string;
  accentColor?: string;
  accentSuffix?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const words = name.split(" ");
  let runningIdx = 0;

  const handleLeave = useCallback(() => {
    setHoveredIdx(null);
  }, []);

  return (
    <span
      ref={containerRef}
      onMouseLeave={handleLeave}
      className={`inline-block cursor-default select-none ${className}`}
    >
      <span className="sr-only">
        {name}
        {accentSuffix ?? ""}
      </span>
      <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.24em]">
        {words.map((word, w) => {
          const isLastWord = w === words.length - 1;
          return (
            <span key={`word-${w}`} className="inline-flex whitespace-nowrap">
              {[...word].map((char, c) => {
                const idx = runningIdx++;
                const dist = hoveredIdx === null ? Infinity : Math.abs(hoveredIdx - idx);

                const lift = reduce
                  ? 0
                  : dist === 0
                    ? -11
                    : dist === 1
                      ? -5.5
                      : dist === 2
                        ? -2
                        : 0;

                const scale = reduce
                  ? 1
                  : dist === 0
                    ? 1.07
                    : dist === 1
                      ? 1.03
                      : 1;

                const isLit = dist === 0 || dist === 1;

                return (
                  <motion.span
                    key={`${w}-${c}`}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    animate={{
                      y: lift,
                      scale,
                      color: isLit ? accentColor : baseColor,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 22,
                      mass: 0.7,
                    }}
                    className="inline-block origin-bottom will-change-transform"
                  >
                    {char}
                  </motion.span>
                );
              })}
              {isLastWord && accentSuffix ? (
                <span style={{ color: accentColor }} className="inline-block">
                  {accentSuffix}
                </span>
              ) : null}
            </span>
          );
        })}
      </span>
    </span>
  );
}
