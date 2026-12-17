"use client";

import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useMemo, type ElementType, type ReactNode, type RefObject } from "react";

type TimelineContentProps = {
  children?: ReactNode;
  as?: ElementType;
  className?: string;
  animationNum: number;
  customVariants?: Variants;
  timelineRef: RefObject<HTMLElement | null>;
};

const DEFAULT_VARIANTS: Variants = {
  visible: (i: number) => ({ y: 0, opacity: 1, filter: "blur(0px)", transition: { delay: i * 0.4, duration: 0.5 } }),
  hidden: { filter: "blur(10px)", y: -20, opacity: 0 },
};

// Reveals its content, in order of animationNum, once the timeline container scrolls into view
export function TimelineContent({
  children,
  as = "div",
  className,
  animationNum,
  customVariants,
  timelineRef,
}: TimelineContentProps) {
  const inView = useInView(timelineRef, { once: true, amount: 0.15 });
  const reduce = useReducedMotion();
  const MotionTag = useMemo(() => motion.create(as), [as]);

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      custom={animationNum}
      variants={customVariants ?? DEFAULT_VARIANTS}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {children}
    </MotionTag>
  );
}
