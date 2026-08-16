"use client";

import {
  Blocks,
  BookOpen,
  Bug,
  Code2,
  Database,
  Eye,
  FileText,
  Gauge,
  GitBranch,
  GitPullRequest,
  Handshake,
  MessageCircle,
  MessageSquare,
  Rocket,
  Sparkles,
  Target,
  TestTube2,
  Users,
  Workflow,
  Bot,
  Network,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { SectionHeading, ACCENT_GRADIENT } from "./section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";

type Skill = {
  name: string;
  icon: LucideIcon;
  description: string;
};

type SkillCategory = {
  label: string;
  icon: LucideIcon;
  skills: Skill[];
};

const TECHNICAL_CATEGORIES: SkillCategory[] = [
  {
    label: "Arquitectura & diseño",
    icon: Blocks,
    skills: [
      {
        name: "Arquitectura de software",
        icon: Blocks,
        description:
          "Estructuro aplicaciones pensando en escalabilidad y mantenimiento.",
      },
      {
        name: "Diseño de APIs REST",
        icon: Network,
        description:
          "Endpoints claros, versionados y documentados para consumir sin fricción.",
      },
      {
        name: "Modelado de datos",
        icon: Database,
        description:
          "Diseño esquemas relacionales que crecen con el producto, no contra él.",
      },
      {
        name: "Código limpio y mantenible",
        icon: Code2,
        description:
          "Escribo código que otros entienden y que sobrevive al tiempo.",
      },
    ],
  },
  {
    label: "Calidad & testing",
    icon: TestTube2,
    skills: [
      {
        name: "Testing unitario e integración",
        icon: TestTube2,
        description:
          "Pruebas que protegen el comportamiento real, no solo la cobertura.",
      },
      {
        name: "Code review riguroso",
        icon: GitPullRequest,
        description:
          "Reviso el código ajeno con criterio técnico y respeto.",
      },
      {
        name: "Optimización de rendimiento",
        icon: Gauge,
        description:
          "Mido antes de optimizar: consultas, endpoints y tiempos de carga.",
      },
      {
        name: "Debugging sistemático",
        icon: Bug,
        description:
          "Reproduzco, aíslo y corrijo errores con método, no a los golpes.",
      },
    ],
  },
  {
    label: "Entrega & colaboración",
    icon: Rocket,
    skills: [
      {
        name: "Git / Gitflow",
        icon: GitBranch,
        description:
          "Flujos de ramas y commits que mantienen el historial limpio.",
      },
      {
        name: "Pipelines de CI/CD",
        icon: Workflow,
        description:
          "Automatizo build, tests y despliegue para entregar con confianza.",
      },
      {
        name: "Documentación técnica",
        icon: FileText,
        description:
          "Documento lo necesario para que el equipo y el cliente no dependan de mí.",
      },
      {
        name: "Comunicación con clientes",
        icon: MessageSquare,
        description:
          "Traduzco necesidades de negocio en requisitos técnicos claros.",
      },
    ],
  },
  {
    label: "IA & automatización",
    icon: Sparkles,
    skills: [
      {
        name: "Prototipado rápido con LLMs",
        icon: Sparkles,
        description:
          "Llevo ideas a código funcional en horas, no en semanas.",
      },
      {
        name: "Agentes y skills especializadas",
        icon: Bot,
        description:
          "Construyo agentes estilo OpenCode/Claude Code para tareas de desarrollo.",
      },
      {
        name: "Automatización de tareas",
        icon: Workflow,
        description:
          "Reduzco tiempo operativo del equipo con herramientas propias.",
      },
    ],
  },
];

const SOFT_SKILLS: { skill: string; icon: LucideIcon }[] = [
  { skill: "Comunicación cercana", icon: MessageCircle },
  { skill: "Liderazgo horizontal", icon: Handshake },
  { skill: "Trabajo bajo presión", icon: Target },
  { skill: "Aprendizaje continuo", icon: BookOpen },
  { skill: "De cero a producción", icon: Rocket },
  { skill: "Trabajo en equipo", icon: Users },
  { skill: "Atención al detalle", icon: Eye },
];

function CategoryCard({
  category,
}: {
  category: SkillCategory;
}): ReactNode {
  const CategoryIcon: LucideIcon = category.icon;
  return (
    <div className="flex flex-col gap-4 rounded-4xl border border-foreground/5 bg-foreground/2 p-5 sm:p-6 dark:bg-foreground/5">
      <div className="flex items-center gap-3">
        <span className="border-accent/20 bg-accent/8 inline-flex h-10 w-10 items-center justify-center rounded-2xl border">
          <CategoryIcon
            className="text-accent h-5 w-5"
            strokeWidth={1.9}
            aria-hidden="true"
          />
        </span>
        <h4 className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
          {category.label}
        </h4>
      </div>

      <ul className="flex flex-col gap-3">
        {category.skills.map((skill) => {
          const SkillIcon: LucideIcon = skill.icon;
          return (
            <li key={skill.name} className="flex items-start gap-3">
              <span className="bg-foreground/5 border-foreground/5 mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border">
                <SkillIcon
                  className="text-foreground/65 h-4 w-4"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground/90 text-[14.5px] font-medium tracking-tight sm:text-[15px]">
                  {skill.name}
                </span>
                <span className="text-foreground/55 mt-0.5 text-[13px] leading-snug tracking-tight sm:text-[13.5px]">
                  {skill.description}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SubLabel({ children }: { children: ReactNode }): ReactNode {
  return (
    <div className="flex items-center gap-3">
      <span className="bg-border/70 h-px flex-1" aria-hidden="true" />
      <span className="text-foreground/50 text-[12px] font-semibold uppercase tracking-[0.18em]">
        {children}
      </span>
      <span className="bg-border/70 h-px flex-1" aria-hidden="true" />
    </div>
  );
}

export function Skills(): ReactNode {
  return (
    <div className="flex flex-col gap-12 sm:gap-14">
      <SectionHeading
        title="Habilidades"
        subline={
          <>
            La forma en que{" "}
            <span className={ACCENT_GRADIENT}>resuelvo problemas</span> y llevo
            un proyecto a producción.
          </>
        }
      />

      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-5">
          <SubLabel>Técnicas</SubLabel>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {TECHNICAL_CATEGORIES.map((category) => (
              <CategoryCard key={category.label} category={category} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <SubLabel>Blandas</SubLabel>
          <div className="flex flex-wrap justify-center gap-3">
            {SOFT_SKILLS.map((item) => {
              const Icon: LucideIcon = item.icon;
              return (
                <SpotlightCard
                  key={item.skill}
                  className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]"
                >
                  <Icon
                    className="text-accent h-6 w-6 transition-colors duration-300 group-hover:text-foreground"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="text-foreground/85 text-[13.5px] font-medium tracking-tight sm:text-[14px]">
                    {item.skill}
                  </span>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
