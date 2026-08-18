"use client";

import { ChevronDown, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";

import { SectionHeading, ACCENT_GRADIENT } from "./section-heading";

type Entry = {
  company: string;
  role: string;
  period: string;
  slug?: string;
  brand?: string;
  icon?: LucideIcon;
  logo?: string;
  logoBg?: string;
  highlights?: string[];
};

const ENTRIES: Entry[] = [
  {
    company: "ziro",
    role: "Founder & Desarrollador Full Stack",
    period: "Sept 2025 – Actualidad",
    brand: "#ffffff",
    logo: "/logos/ziro_logo.png",
    logoBg: "#ffffff",
    highlights: [
      "Empresa de software a la medida con IA (equipo de 4 personas)",
      "Apps full stack con Next.js, Tailwind y Prisma sobre PostgreSQL",
      "Arquitectura, Git/Gitflow, CI/CD y code review para el equipo",
      "Agentes y automatizaciones internas con LLMs que reducen tiempo operativo",
      "Gestión de entregas y relación directa con clientes en Latam y EE.UU.",
    ],
  },
  {
    company: "Fábrica de Software, Universitaria de Colombia",
    role: "Líder de Desarrollo",
    period: "Oct 2025 – Jun 2026",
    brand: "#0E7490",
    logo: "/logos/universitaria.jpg",
    highlights: [
      "Lideré un equipo de hasta ~6 aprendices y devs junior",
      "Sistema del Consultorio Jurídico (casos, usuarios, reportes)",
      "Bolsa de empleo universitaria con flujos de conexión laboral",
      "Optimización de reclutamiento de navieras: menores tiempos de carga, despliegue en AWS",
      "App de gestión de horas de prácticas con aprendices (Valle del Software)",
      "Participación en la v2 de Sicop (sistema jurídico escalable)",
      "Prototipé un sistema con OpenClaw para automatizar agentes de desarrollo",
    ],
  },
  {
    company: "Universitaria de Colombia",
    role: "Practicante Desarrollador",
    period: "Ene 2025 – Jun 2025",
    brand: "#0E7490",
    logo: "/logos/universitaria.jpg",
    highlights: [
      "Reduje ~30% el tiempo de respuesta de la plataforma de turnos médicos",
      "Agendamiento dinámico: eliminó conflictos y mejoró ~20% la disponibilidad de citas",
      "Backend documentado que facilitó la integración con el frontend",
    ],
  },
  {
    company: "Independiente (Shopify)",
    role: "Creador de Tiendas Virtuales",
    period: "Nov 2023 – Mar 2024",
    slug: "shopify",
    highlights: [
      "2 tiendas para clientes en EE.UU. con pagos y temas a medida",
    ],
  },
  {
    company: "Konecta",
    role: "Técnico Gestor de Contenido",
    period: "Nov 2022 – Nov 2023",
    brand: "#B45309",
    logo: "/logos/konecta.png",
    highlights: [
      "100+ recursos audiovisuales (e-learning) en Photoshop, Illustrator y After Effects",
      "Base de diseño visual aplicada hoy a interfaces web",
    ],
  },
  {
    company: "Movistar Perú",
    role: "Agente Call Center",
    period: "Jun 2024 – Jul 2024",
    brand: "#059669",
    logo: "/logos/movistar.png",
    highlights: [
      "Soporte y conversión en portabilidad móvil",
      "Comunicación clara y trabajo bajo presión",
    ],
  },
];

const COLLAPSED_COUNT = 2;
const ROW_HEIGHT = 104;
const ROW_GAP = 8;

export function Experience(): ReactNode {
  const [open, setOpen] = useState(false);
  const collapsedHeight =
    Math.floor(COLLAPSED_COUNT) * ROW_HEIGHT +
    Math.floor(COLLAPSED_COUNT) * ROW_GAP +
    (COLLAPSED_COUNT % 1) * ROW_HEIGHT;
  const hiddenCount = ENTRIES.length - Math.floor(COLLAPSED_COUNT);

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeading
        title="Experiencia"
        subline={
          <>
            Proyectos y equipos reales que me han enseñado a{" "}
            <span className={ACCENT_GRADIENT}>construir</span>,{" "}
            <span className={ACCENT_GRADIENT}>liderar</span> y{" "}
            <span className={ACCENT_GRADIENT}>entregar</span>.
          </>
        }
      />

      <div
        className={`border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative overflow-hidden rounded-4xl border px-3 pt-3 sm:px-5 sm:pt-5 ${
          open ? "pb-3 sm:pb-5" : "pb-0"
        }`}
      >
        <motion.div
          className="relative"
          initial={false}
          animate={{
            height: open ? "auto" : collapsedHeight,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ overflow: "hidden" }}
        >
          <ul className="flex flex-col gap-2">
            {ENTRIES.map((entry) => (
              <li
                key={`${entry.company}-${entry.period}`}
                className="bg-background border-foreground/5 flex items-start gap-4 rounded-3xl border p-3 sm:gap-5 sm:p-4"
                style={{ minHeight: ROW_HEIGHT }}
              >
                <CompanyLogo entry={entry} />
                <div className="flex min-w-0 flex-col py-1">
                  <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                    {entry.company}
                  </span>
                  <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                    {entry.role}
                    <span className="text-foreground/30 mx-2">•</span>
                    <span className="text-foreground/55">{entry.period}</span>
                  </span>
                  {entry.highlights && entry.highlights.length > 0 && (
                    <ul className="mt-2.5 flex flex-col gap-1.5">
                      {entry.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-foreground/55 flex items-start gap-2 text-[13.5px] leading-snug tracking-tight sm:text-[14px]"
                        >
                          <span
                            className="bg-accent mt-[7px] h-1 w-1 shrink-0 rounded-full"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <AnimatePresence>
          {!open && (
            <motion.div
              key="fade"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0"
              style={{
                height: ROW_HEIGHT,
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 80%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 80%)",
              }}
            />
          )}
        </AnimatePresence>

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className={`focus-ring text-foreground flex w-full cursor-pointer items-center justify-center gap-1.5 bg-transparent text-[15px] font-medium tracking-tight ${
              open
                ? "relative mt-4"
                : "absolute inset-x-0 bottom-0 z-10 py-3 sm:py-4"
            }`}
          >
            {open ? "Ver menos" : `Ver ${hiddenCount} más`}
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              className="inline-flex"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </button>
        )}
      </div>
    </div>
  );
}

function CompanyLogo({ entry }: { entry: Entry }): ReactNode {
  const Icon: LucideIcon | undefined = entry.icon;
  return (
    <span
      className="ring-foreground/8 inline-flex h-14 w-14 shrink-0 items-center justify-center bg-white ring-1 dark:ring-white/10"
      aria-hidden="true"
      style={{
        borderRadius: 16,
        ...(entry.slug
          ? {}
          : entry.logo && !entry.logoBg
            ? {}
            : { backgroundColor: entry.logoBg ?? entry.brand }),
      }}
    >
      {entry.slug ? (
        <img
          src={`https://cdn.simpleicons.org/${entry.slug}`}
          alt=""
          width={24}
          height={24}
          className="h-6 w-6"
          draggable={false}
        />
      ) : entry.logo ? (
        <img
          src={entry.logo}
          alt=""
          width={24}
          height={24}
          className="h-7 w-7 object-contain"
          draggable={false}
        />
      ) : Icon ? (
        <Icon className="h-6 w-6 text-white" strokeWidth={1.75} />
      ) : (
        <span className="text-[20px] font-semibold tracking-tight text-white">
          {entry.company.charAt(0)}
        </span>
      )}
    </span>
  );
}