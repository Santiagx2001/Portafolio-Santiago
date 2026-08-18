import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { QuickFacts } from "@/components/about/quick-facts";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Acerca de mí",
  description: "Sobre mí, mi trayectoria y cómo contactarme.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="flex justify-center items-center mx-auto w-full max-w-275 px-6 pb-14 sm:px-10 h-auto mt-40 md:mt-50 md:h-[calc(100svh-0rem)]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <FadeIn className="md:col-span-8 flex flex-col gap-6">
            <h1 className="font-serif text-3xl font-bold leading-[1.05] tracking-tight text-foreground md:text-4xl lg:text-5xl">
              ¡Hola! Soy <br className="md:hidden" /> Santiago Salazar
            </h1>
            <p className="max-w-xl text-md leading-[1.45] tracking-tight text-foreground/65 sm:text-lg">
              Desarrollador full stack con foco en soluciones impulsadas por IA
              y una base de diseño que se nota en cada producto.
            </p>
            <div className="space-y-5 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
              <p>
                Soy un{" "}
                <strong className="font-semibold text-foreground">
                  desarrollador full stack
                </strong>{" "}
                con foco en soluciones impulsadas por IA. Fundé y lidero{" "}
                <strong className="font-semibold text-foreground">ziro</strong>
                , una empresa de software a la medida con sede en Bogotá; mi
                formación en diseño (SENA, audiovisuales y multimedia) hace que
                cada producto se sienta cuidado, de lo visual a la arquitectura.
              </p>
              <p>
                Cuento con{" "}
                <strong className="font-semibold text-foreground">
                  dos años de experiencia
                </strong>{" "}
                en proyectos reales. Construyo aplicaciones full stack con{" "}
                <strong className="font-semibold text-foreground">
                  Next.js, React y TypeScript
                </strong>
                , APIs con{" "}
                <strong className="font-semibold text-foreground">
                  Node.js / Express y Python (Flask, FastAPI)
                </strong>{" "}
                y bases de datos con{" "}
                <strong className="font-semibold text-foreground">
                  Prisma y PostgreSQL
                </strong>
                . Mi flujo es nativo de IA: prototipos rápidos con LLMs, agentes
                y skills especializadas que reducen el tiempo operativo de mis
                equipos. Me interesa especialmente{" "}
                <strong className="font-semibold text-foreground">
                  aprender sobre sistemas de IA, agentes
                </strong>{" "}
                y nuevas formas de integrar estas tecnologías en productos
                reales.
              </p>
              <p>
                Trabajo con{" "}
                <strong className="font-semibold text-foreground">
                  comunicación cercana
                </strong>
                ,{" "}
                <strong className="font-semibold text-foreground">
                  liderazgo horizontal
                </strong>{" "}
                y{" "}
                <strong className="font-semibold text-foreground">
                  disposición para asumir nuevos retos
                </strong>
                , llevando ideas desde su concepción hasta soluciones
                funcionales en producción. Tengo un fuerte compromiso con el
                aprendizaje continuo: exploro nuevas tecnologías, herramientas
                y buenas prácticas para mejorar la forma en que desarrollo
                software. Español nativo e inglés A2, suficiente para leer
                documentación técnica.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="md:col-span-4">
            <div className="md:sticky md:top-24">
              <QuickFacts />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto w-full max-w-275 px-6 pb-20 sm:px-10 sm:pb-28">
        <div className="flex flex-col gap-16 sm:gap-24">
          <Experience />
          <Education />
          <Skills />
          <Stack />
        </div>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}