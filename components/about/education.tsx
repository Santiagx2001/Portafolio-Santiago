import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { SectionHeading, ACCENT_GRADIENT } from "./section-heading";

type Entry = {
  school: string;
  degree: string;
  period: string;
  slug?: string;
  icon?: LucideIcon;
  logo?: string;
};

const ENTRIES: Entry[] = [
  {
    school: "Universitaria de Colombia",
    degree: "Ingeniería de Software",
    period: "2024 – Actualidad",
    logo: "/logos/universitaria.jpg",
  },
  {
    school: "SENA",
    degree: "Elaboración de Audiovisuales",
    period: "2022 – 2024",
    logo: "/logos/sena.png",
  },
  {
    school: "SENA",
    degree: "Producción de Imágenes Digitales",
    period: "2022",
    logo: "/logos/sena.png",
  },
  {
    school: "SENA",
    degree: "Producción Multimedia",
    period: "2019 – 2021",
    logo: "/logos/sena.png",
  },
];

const ROW_HEIGHT = 68;

export function Education(): ReactNode {
  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeading
        title="Formación"
        subline={
          <>
            Ingeniería de software y una base en{" "}
            <span className={ACCENT_GRADIENT}>diseño</span> que se nota en cada
            producto.
          </>
        }
      />

      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border p-3 sm:p-5">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => (
            <li
              key={`${entry.school}-${entry.period}`}
              className="bg-background border-foreground/5 flex items-center gap-4 rounded-3xl border p-3 sm:gap-5 sm:p-4"
              style={{ minHeight: ROW_HEIGHT }}
            >
              <SchoolLogo entry={entry} />
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                  {entry.school}
                </span>
                <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                  {entry.degree}
                  <span className="text-foreground/30 mx-2">•</span>
                  <span className="text-foreground/55">{entry.period}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SchoolLogo({ entry }: { entry: Entry }): ReactNode {
  const Icon: LucideIcon | undefined = entry.icon;
  return (
    <span
      className="border-foreground/15 inline-flex h-14 w-14 shrink-0 items-center justify-center border"
      aria-hidden="true"
      style={{ borderRadius: 16 }}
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
        <Icon className="text-foreground/60 h-6 w-6" strokeWidth={1.75} />
      ) : (
        <span className="text-foreground/60 text-[20px] font-semibold tracking-tight">
          {entry.school.charAt(0)}
        </span>
      )}
    </span>
  );
}