import { ContactCard } from "@/components/contact/contact-card";
import { Projects } from "@/components/projects/projects";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Proyectos",
  description: "Proyectos reales desplegados por Santiago Salazar.",
  path: "/projects",
});

export default function ProjectsPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-275 px-6 pt-35 pb-16 sm:px-10 sm:pt-100 sm:pb-20">
        <FadeIn className="flex flex-col items-center gap-5 text-center">
          <h1 className="font-serif text-3xl font-bold leading-[1.05] tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Mis proyectos
          </h1>
          <p className="max-w-xl text-md leading-[1.4] tracking-tight text-foreground/65 sm:text-lg">
            Sitios web y aplicaciones reales que he desarrollado y desplegado.
          </p>
        </FadeIn>
      </section>
      <Projects eagerImages />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
