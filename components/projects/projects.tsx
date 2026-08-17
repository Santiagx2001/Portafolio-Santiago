import { ArrowRight, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

import { FadeIn } from "@/components/ui/motion-primitives";
import { PROJECTS, type Project } from "@/lib/projects";

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
  eagerImages?: boolean;
};

export async function Projects({
  withHeadline = false,
  viewMoreVisible = false,
  eagerImages = false,
}: ProjectsProps): Promise<ReactNode> {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-10 sm:pb-14">
            <h2 className="font-serif text-3xl font-bold leading-[1.05] tracking-tight text-foreground md:text-4xl lg:text-5xl">
              Mis proyectos
            </h2>
            <p className="max-w-xl text-md leading-[1.45] tracking-tight text-foreground/65 sm:text-lg">
              Cada proyecto cuenta una historia: un <span className="font-extrabold bg-linear-to-r from-accent via-red-400 to-accent bg-clip-text text-transparent">problema</span>, una <span className="font-extrabold bg-linear-to-r from-accent via-red-400 to-accent bg-clip-text text-transparent">solución</span> y el <span className="font-extrabold bg-linear-to-r from-accent via-red-400 to-accent bg-clip-text text-transparent">aprendizaje</span> que me llevó a hacerlo posible.
            </p>
          </FadeIn>
        ) : null}

        {items.length === 0 ? (
          <div className="rounded-3xl border border-foreground/8 bg-background p-10 text-center sm:p-14">
            <p className="mx-auto max-w-[40ch] text-[16px] leading-[1.5] tracking-tight text-foreground/65">
              No hay proyectos para mostrar en este momento.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
            {items.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                eager={eagerImages}
              />
            ))}
          </div>
        )}

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              Ver todos los proyectos
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  eager = false,
}: {
  project: Project;
  index: number;
  eager?: boolean;
}): ReactNode {
  const Icon = project.icon;

  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
    >
      <Link
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="project-card group flex flex-col overflow-hidden rounded-3xl border border-foreground/8 bg-background"
      >
        {/* Screenshot */}
        <div className="relative aspect-video w-full overflow-hidden border-b border-foreground/8 bg-foreground/5">
          <Image
            src={project.image}
            alt={`Screenshot de ${project.title}`}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={eager && index < 2}
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 opacity-0 transition-all duration-300 group-hover:bg-foreground/10 group-hover:opacity-100">
            <div className="flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground shadow-lg">
              <ExternalLink className="h-4 w-4" />
              Visitar sitio
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-3 p-4 sm:p-5">
          <header className="flex items-center gap-2.5">
            <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-accent">
              <Icon className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="text-[11px] font-medium uppercase tracking-wider text-foreground/50">
                {project.category}
              </span>
              <h3 className="text-[18px] font-semibold leading-tight tracking-tight text-foreground sm:text-[20px]">
                {project.title}
              </h3>
            </div>
          </header>

          <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/4 px-2.5 py-0.5 text-[11px] font-medium tracking-tight text-foreground/70"
              >
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </FadeIn>
  );
}
