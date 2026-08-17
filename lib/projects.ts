import type { ComponentType } from "react";
import { Globe, ShoppingCart } from "lucide-react";

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  liveUrl: string;
  image: string;
  icon: ComponentType<{ className?: string }>;
};

export const PROJECTS: Project[] = [
  {
    slug: "ziro-team",
    title: "ziro.",
    description: "Plataforma de desarrollo de software a medida. Soluciones tecnológicas personalizadas para empresas.",
    category: "Sitio web",
    technologies: ["Next.js", "TypeScript", "Tailwind"],
    liveUrl: "https://ziro.team",
    image: "/projects/ziro-team.webp",
    icon: Globe,
  },
  {
    slug: "rymgas",
    title: "RYMGAS",
    description: "E-commerce especializado en productos y servicios de gas. Diseño moderno y experiencia de usuario optimizada.",
    category: "E-commerce",
    technologies: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://rymgas.com",
    image: "/projects/rymgas.webp",
    icon: ShoppingCart,
  },
];
