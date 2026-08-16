"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";

import { useReducedMotion } from "@/lib/motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(231, 27, 31, 0.16)",
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);
  const sx = useSpring(mx, { stiffness: 180, damping: 24, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 180, damping: 24, mass: 0.6 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>): void => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  const handleLeave = (): void => {
    mx.set(-999);
    my.set(-999);
  };

  const spotlight = useMotionTemplate`radial-gradient(
    260px circle at ${sx}px ${sy}px,
    ${spotlightColor},
    transparent 75%
  )`;

  const hoverProps = reduced ? {} : { whileHover: { y: -3 } };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...hoverProps}
      transition={{ duration: 0.35, ease: EASE }}
      className={`group relative overflow-hidden rounded-4xl border border-foreground/5 bg-foreground/2 transition-colors duration-300 hover:border-foreground/20 dark:bg-foreground/5 ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-2.5 p-4 text-center sm:p-5">
        {children}
      </div>
    </motion.div>
  );
}