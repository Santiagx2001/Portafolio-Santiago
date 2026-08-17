"use client";

import { useEffect, useState, type ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";
import TextLoop from "@/components/ui/TextLoop";

const tecnologias = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "GraphQL",
  "REST APIs",
  "Docker",
  "Kubernetes",
  "AWS",
  "GCP",
  "Firebase",
  "Redux",
  "vitest",
];

function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 768px)");
    setIsMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return isMobile;
}

export function QuoteLoop(): ReactNode {
  const isMobile = useIsMobile();
  const fontSize = isMobile ? 60 : 22;
  const ribbonWidth = isMobile ? 150 : 60;
  const viewWidth = isMobile ? 600 : 1200;
  const viewHeight = isMobile ? 300 : 200;
  const curviness = isMobile ? 40 : 60;

  return (
    <section className="relative w-full overflow-hidden">
      <FadeIn>
        <TextLoop
          text={tecnologias.join(" ✦ ")}
          shape="wave"
          speed={30}
          fontSize={fontSize}
          fontWeight={200}
          letterSpacing={0}
          uppercase={true}
          color="#ffffff"
          ribbon={true}
          ribbonColor="#e71b1f"
          ribbonWidth={ribbonWidth}
          separator=" ✦ "
          curviness={curviness}
          pauseOnHover={false}
          viewWidth={viewWidth}
          viewHeight={viewHeight}
        />
      </FadeIn>
    </section>
  );
}
