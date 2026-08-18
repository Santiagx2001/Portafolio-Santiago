"use client";

import type { ReactNode } from "react";

import { useReducedMotion } from "@/lib/motion";
import { SectionHeading, ACCENT_GRADIENT } from "./section-heading";
import "./stack.css";

type Chip = {
  label: string;
  slug?: string;
  bg: string;
  fg: string;
  iconUrl?: string;
};

const CHIPS: Chip[] = [
  { label: "React", slug: "react", bg: "#1FB6CB", fg: "#ffffff" },
  { label: "Next.js", slug: "nextdotjs", bg: "#1f1f1f", fg: "#ffffff" },
  { label: "Vite", slug: "vite", bg: "#646CFF", fg: "#ffffff" },
  {
    label: "TypeScript",
    slug: "typescript",
    bg: "#2F74C0",
    fg: "#ffffff",
  },
  { label: "Node.js", slug: "nodedotjs", bg: "#339933", fg: "#ffffff" },
  { label: "Express", slug: "express", bg: "#1f1f1f", fg: "#ffffff" },
  { label: "Python", slug: "python", bg: "#3776AB", fg: "#ffffff" },
  { label: "Flask", slug: "flask", bg: "#1f1f1f", fg: "#ffffff" },
  { label: "FastAPI", slug: "fastapi", bg: "#009688", fg: "#ffffff" },
  {
    label: "Tailwind CSS",
    slug: "tailwindcss",
    bg: "#2BBCF5",
    fg: "#ffffff",
  },
  { label: "Prisma", slug: "prisma", bg: "#2D3748", fg: "#ffffff" },
  { label: "SQLAlchemy", slug: "sqlalchemy", bg: "#D71F00", fg: "#ffffff" },
  { label: "PostgreSQL", slug: "postgresql", bg: "#4169E1", fg: "#ffffff" },
  { label: "MySQL", slug: "mysql", bg: "#4479A1", fg: "#ffffff" },
  { label: "MongoDB", slug: "mongodb", bg: "#47A248", fg: "#ffffff" },
  { label: "Docker", slug: "docker", bg: "#2496ED", fg: "#ffffff" },
  { label: "Git/Gitflow", slug: "git", bg: "#F05032", fg: "#ffffff" },
  { label: "CI/CD", slug: "githubactions", bg: "#2088FF", fg: "#ffffff" },
  { label: "AWS", bg: "#232F3E", fg: "#ffffff", iconUrl: "/logos/aws.svg" },
];

const CHIP_RADIUS = 14;
const ICON_RADIUS = 10;

const EDGE_MASK =
  "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)";

function MarqueeRow({
  chips,
  direction,
  reduced,
}: {
  chips: Chip[];
  direction: "left" | "right";
  reduced: boolean;
}): ReactNode {
  const animClass = reduced
    ? ""
    : direction === "left"
      ? "marquee-track marquee-track--left"
      : "marquee-track marquee-track--right";

  return (
    <div className="group flex overflow-hidden">
      <div
        className={`${animClass} flex w-max items-center group-hover:[animation-play-state:paused]`}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-3 pr-3"
          >
            {chips.map((chip) => (
              <ChipPill key={`${copy}-${chip.label}`} chip={chip} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Stack(): ReactNode {
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-col gap-12 sm:gap-14">
      <SectionHeading
        title="Tecnologías"
        subline={
          <>
            El stack con el que llevo ideas{" "}
            <span className={ACCENT_GRADIENT}>de cero a producción</span>.
          </>
        }
      />

      <div
        className="flex flex-col gap-4"
        style={{
          maskImage: EDGE_MASK,
          WebkitMaskImage: EDGE_MASK,
        }}
      >
        <MarqueeRow chips={CHIPS} direction="left" reduced={reduced} />
        <MarqueeRow chips={[...CHIPS].reverse()} direction="right" reduced={reduced} />
      </div>
    </div>
  );
}

function ChipPill({ chip }: { chip: Chip }): ReactNode {
  return (
    <div
      className="dark:ring-1 dark:ring-white/15 inline-flex items-center gap-2 p-1 pr-2 text-[15px] font-medium tracking-tight sm:text-[16px]"
      style={{
        backgroundColor: chip.bg,
        color: chip.fg,
        borderRadius: `${CHIP_RADIUS}px`,
      }}
    >
      <span
        className="inline-flex h-8 w-8 items-center justify-center bg-white/95"
        style={{ borderRadius: `${ICON_RADIUS}px` }}
        aria-hidden="true"
      >
        <img
          src={chip.iconUrl ?? (chip.slug ? `https://cdn.simpleicons.org/${chip.slug}` : "")}
          alt=""
          width={18}
          height={18}
          className="h-5 w-5"
          draggable={false}
        />
      </span>
      <span>{chip.label}</span>
    </div>
  );
}