import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";

export function Hero(): ReactNode {
  return (
    <section className="relative w-full h-[calc(100svh-100px)] flex items-center justify-center">
      <div className="mx-auto w-full max-w-275 px-6 pt-44 pb-24 sm:px-10 sm:pt-56 sm:pb-32">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-8">
          <FadeIn className="flex flex-col gap-4">
            <p className="text-[20px] leading-tight tracking-tight font-medium text-foreground">
              Hola, soy <span className="bg-accent px-2 py-1 rounded-lg text-white">Santiago Salazar</span>
            </p>

            <h1 className="text-3xl font-bold leading-[1.05] tracking-tight text-foreground md:text-4xl lg:text-5xl">
              <span className="block whitespace-nowrap">
                Ingeniero de software
              </span>
              <span className="block whitespace-nowrap">
                &amp; Diseñador gráfico
              </span>
            </h1>

            <p className="max-w-xl text-lg leading-[1.4] tracking-tight text-pretty text-foreground/65">
              Soy desarrollador y disfruto construir cosas que funcionen bien y se vean bien. Creo APIs y aplicaciones web combinando código limpio, diseño y aprendizaje constante.
            </p>

            <blockquote className="border-l-2 border-accent pl-4 italic text-foreground/70">
              <p>"Si puedes imaginarlo, puedes programarlo"</p>
              <cite className="mt-1 block text-sm not-italic text-foreground/50">— Alejandro Taboada</cite>
            </blockquote>

            <HeroCtas />
          </FadeIn>

          <ScaleUnblur className="flex justify-stretch md:justify-end">
            <div className="relative aspect-square w-full md:max-w-105 overflow-hidden rounded-4xl border border-foreground/8 bg-background p-1.5 shadow-sm  hover:scale-102 transition-transform duration-500 hover:rotate-1">
              <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
                <img
                  src="/yo-animado.png"
                  alt="Santiago Salazar"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </ScaleUnblur>
        </div>
      </div>
    </section>
  );
}