"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";

import { ChannelSwitch, ContactForm, type ContactChannel } from "./contact-form";
import { FadeIn } from "@/components/ui/motion-primitives";
import { ShaderFlow } from "../shaders/shader-flow";

const CARD_FADE_MASK =
  "radial-gradient(ellipse 90% 110% at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 40%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.4) 90%, rgba(0,0,0,0.15) 100%)";

export function ContactCard(): ReactNode {
  const [channel, setChannel] = useState<ContactChannel>("email");

  return (
    <section id="contacto" className="mx-auto my-12 w-full max-w-275 px-6 sm:my-20 sm:px-10 md:hover:scale-101 transition-transform duration-500">
      <FadeIn>
        <div className="relative w-full overflow-hidden rounded-4xl border border-foreground/8 bg-background p-1.5 shadow-sm">
          <div className="relative w-full overflow-hidden rounded-[1.6rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-25"
              style={{
                WebkitMaskImage: CARD_FADE_MASK,
                maskImage: CARD_FADE_MASK,
              }}
            >
              <ShaderFlow scale={3} brightness={3} colorLowA={[0.3, 0.03, 0.04]} colorHighA={[0.91, 0.098, 0.114]}/>
            </div>

            <div className="relative grid gap-8 p-6 sm:gap-10 sm:p-7 md:grid-cols-2 md:items-start md:gap-10 md:p-8">
              {/* Left column: title, text, switch */}
              <motion.div
                className="flex flex-col items-center md:items-start gap-5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="font-serif text-3xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  ¡Contactame!
                </h2>
                <p className="text-md md:text-lg leading-[1.4] text-center md:text-start tracking-tight text-foreground/65 sm:text-xl">
                  Siempre abierto a nuevos proyectos, ideas creativas u
                  oportunidades. ¡Escríbeme y hablemos!
                </p>

                <div className="mt-auto pt-4">
                  <p className="mb-2.5 text-[13px] text-center md:text-start font-medium tracking-tight text-foreground/50">
                    ¿Cómo prefieres contactarme?
                  </p>
                  <ChannelSwitch channel={channel} onChange={setChannel} />
                </div>

              </motion.div>

              {/* Right column: form */}
              <motion.div
                className="border-foreground/8 rounded-[1.1rem] md:border md:bg-background/50 p-4 sm:p-5 backdrop-blur-sm"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <ContactForm channel={channel} />
              </motion.div>

              {/* Tobby image on desktop, in right column below form — removed, keeping it only on left for mobile */}
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
