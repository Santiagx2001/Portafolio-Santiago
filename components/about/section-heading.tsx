"use client";

import { FadeIn } from "@/components/ui/motion-primitives";
import type { ReactNode } from "react";

export const ACCENT_GRADIENT =
  "font-extrabold bg-linear-to-r from-accent via-red-400 to-accent bg-clip-text text-transparent";

export function SectionHeading({
  title,
  subline,
}: {
  title: string;
  subline: ReactNode;
}): ReactNode {
  return (
    <FadeIn className="flex flex-col items-center gap-4 text-center">
      <h2 className="font-serif text-3xl font-bold leading-[1.05] tracking-tight text-foreground md:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="max-w-xl text-md leading-[1.45] tracking-tight text-foreground/65 sm:text-lg">
        {subline}
      </p>
    </FadeIn>
  );
}