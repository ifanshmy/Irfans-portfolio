"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { spring, stagger } from "./presets";

type Props = {
  text: string;
  by?: "words" | "letters";
  delay?: number;
  once?: boolean;
  preset?: keyof typeof spring;
  accentSuffix?: string;
  accentClassName?: string;
  className?: string;
};

export function SplitText({
  text,
  by = "words",
  delay = 0,
  once = true,
  preset = "reveal",
  accentSuffix,
  accentClassName = "text-accent",
  className = "",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const y = by === "words" ? "0.35em" : "0.28em";
  const step = by === "words" ? stagger.word : stagger.letter;
  let i = 0;

  const renderUnit = (content: React.ReactNode, key: string) => {
    const index = i++;
    return (
      <motion.span
        key={key}
        className="inline-block"
        initial={{ opacity: 0, y: reduce ? 0 : y }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : y }}
        transition={{ ...spring[preset], delay: delay + index * step }}
      >
        {content}
      </motion.span>
    );
  };

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">
        {text}
        {accentSuffix ?? ""}
      </span>
      <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.26em]">
        {words.map((word, w) => {
          const isLast = w === words.length - 1;
          if (by === "words") {
            return renderUnit(
              <span className="whitespace-nowrap">
                {word}
                {isLast && accentSuffix ? (
                  <span className={accentClassName}>{accentSuffix}</span>
                ) : null}
              </span>,
              `w-${w}`
            );
          }
          return (
            <span key={`w-${w}`} className="inline-flex whitespace-nowrap">
              {[...word].map((ch, c) => renderUnit(ch, `${w}-${c}`))}
              {isLast && accentSuffix
                ? renderUnit(
                    <span className={accentClassName}>{accentSuffix}</span>,
                    `suffix-${w}`
                  )
                : null}
            </span>
          );
        })}
      </span>
    </span>
  );
}
