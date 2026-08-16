import { Briefcase, Languages, Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";

const EMAIL = "ssalazarb918@gmail.com";

type Fact = {
  icon: typeof MapPin;
  label: string;
  value: string;
  href?: string;
};

const FACTS: Fact[] = [
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Bogotá, Colombia",
  },
  {
    icon: Briefcase,
    label: "Rol actual",
    value: "Founder & Desarrollador Full Stack · ziro",
  },
  {
    icon: Languages,
    label: "Idiomas",
    value: "Español nativo · Inglés A2",
  },
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
];

export function QuickFacts(): ReactNode {
  return (
    <aside className="rounded-4xl border border-foreground/5 bg-foreground/2 p-6 sm:p-8 dark:bg-foreground/5">
      <h2 className="font-serif text-xl font-bold tracking-tight text-foreground sm:text-2xl">
        Datos rápidos
      </h2>
      <ul className="mt-7 flex flex-col gap-6">
        {FACTS.map((fact) => {
          const Icon = fact.icon;
          const content = (
            <>
              <span className="bg-accent/10 text-accent inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-foreground/8">
                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-foreground/50 text-[12px] font-semibold uppercase tracking-[0.14em]">
                  {fact.label}
                </span>
                <span className="text-foreground/85 text-[15px] font-medium tracking-tight">
                  {fact.value}
                </span>
              </span>
            </>
          );
          return (
            <li key={fact.label} className="flex items-start gap-3.5">
              {fact.href ? (
                <a
                  href={fact.href}
                  className="focus-ring flex items-start gap-3.5 rounded-2xl transition-colors hover:text-foreground"
                >
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}