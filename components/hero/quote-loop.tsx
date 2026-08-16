import type { ReactNode } from "react";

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

export function QuoteLoop(): ReactNode {
  return (
    <section className="relative w-full  overflow-hidden ">
      <FadeIn>
        <TextLoop
          text= {tecnologias.join(" ✦ ")}
          shape="wave"
          speed={30}
          fontSize={22}
          fontWeight={200}
          letterSpacing={0}
          uppercase={true}
          color="#ffffff"
          ribbon={true}
          ribbonColor="#e71b1f"
          ribbonWidth={60}
          separator=" ✦ "
          curviness={60}
          pauseOnHover={false}
        />
      </FadeIn>
    </section>
  );
}
