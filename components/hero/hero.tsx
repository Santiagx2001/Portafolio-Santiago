import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import Image from "next/image";

export function Hero(): ReactNode {
  return (
    <section className="relative w-full min-h-svh md:min-h-[calc(100svh-100px)] flex items-center justify-center">
      <div className="mx-auto w-full max-w-275 px-6 pt-35 pb-24 sm:px-10 sm:pt-56 sm:pb-32">
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-2 md:gap-0">
          <p className="text-lg md:text-2xl leading-tight tracking-tight text-center md:text-start font-medium text-foreground md:col-start-1 md:row-start-1">
            ¡Hola!, soy <span className="bg-accent px-1 md:px-2 md:py-1 rounded-lg text-white">Santiago</span>
          </p>

          <ScaleUnblur className="flex justify-center md:col-start-2 md:row-start-1 md:row-span-2">
            <div className="relative aspect-square w-full max-w-60 md:max-w-105 overflow-hidden rounded-4xl border border-foreground/8 bg-background p-1.5 shadow-sm  hover:scale-102 transition-transform duration-500 hover:rotate-1">
              <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
                <Image
                  src="/yo-animado.webp"
                  alt="Santiago Salazar"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 50vw, 420px"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </ScaleUnblur>

          <FadeIn className="flex flex-col items-center md:items-start gap-4 md:col-start-1 md:row-start-2">
            <h1 className="text-2xl font-bold leading-[1.05] tracking-tight text-center md:text-start text-foreground md:text-4xl lg:text-5xl">
              <span className="block whitespace-nowrap">
                Ingeniero de software
              </span>
              <span className="block whitespace-nowrap">
                &amp; Diseñador gráfico
              </span>
            </h1>

            <p className="max-w-xl text-sm md:text-lg leading-[1.4] tracking-tight text-center md:text-start text-balance md:text-pretty text-foreground/65">
              Soy desarrollador y disfruto construir cosas que funcionen bien y se vean bien. Creo APIs y aplicaciones web combinando código limpio, diseño y aprendizaje constante.
            </p>

            <blockquote className="text-sm md:text-lg border-l-2 border-accent pl-4 italic text-foreground/70">
              <p>"Si puedes imaginarlo, puedes programarlo"</p>
              <cite className="mt-1 block text-sm not-italic text-foreground/50">— Alejandro Taboada</cite>
            </blockquote>

            <HeroCtas />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}