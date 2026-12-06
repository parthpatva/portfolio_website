"use client";

import { useMemo, useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

type ScrollInkTextProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  id?: string;
  offset?: [string, string];
};

/**
 * Apple-style ink reveal: words start dim and solidify as you scroll.
 */
export function ScrollInkText({
  text,
  as = "p",
  className = "",
  id,
  offset = ["start 0.9", "start 0.28"],
}: ScrollInkTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const words = useMemo(() => text.trim().split(/\s+/).filter(Boolean), [text]);
  const Tag = as;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as ["start 0.9", "start 0.28"],
  });

  if (prefersReducedMotion || words.length === 0) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag
      id={id}
      // Semantic tag varies; scroll target only needs an element box.
      ref={ref as never}
      className={`scroll-ink ${className}`.trim()}
      aria-label={text}
    >
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, (index + 0.8) / words.length);
        return (
          <InkWord
            key={`${word}-${index}`}
            progress={scrollYProgress}
            range={[start, end]}
          >
            {word}
          </InkWord>
        );
      })}
    </Tag>
  );
}

function InkWord({
  children,
  progress,
  range,
}: {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, [range[0], range[1]], [0.16, 1]);
  const y = useTransform(progress, [range[0], range[1]], [5, 0]);

  return (
    <motion.span className="scroll-ink__word" style={{ opacity, y }}>
      {children}
    </motion.span>
  );
}
