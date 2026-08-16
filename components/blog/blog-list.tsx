import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";
import type { BlogPostMeta } from "@/lib/blog/posts";

type BlogListProps = {
  posts: BlogPostMeta[];
  withHeadline?: boolean;
  maxItems?: number;
};

export function BlogList({ posts, withHeadline = false, maxItems }: BlogListProps): ReactNode {
  const displayPosts = maxItems ? posts.slice(0, maxItems) : posts;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="font-serif text-3xl font-bold leading-[1.05] tracking-tight text-foreground md:text-4xl lg:text-5xl">
              Notas de un desarrollador
            </h2>
            <p className="max-w-xl text-md leading-[1.45] tracking-tight text-foreground/65 sm:text-lg text-pretty">
              Comparto mis <span className="font-extrabold bg-linear-to-r from-accent via-red-400 to-accent bg-clip-text text-transparent">experiencias</span>, <span className="font-extrabold bg-linear-to-r from-accent via-red-400 to-accent bg-clip-text text-transparent">aprendizajes</span> y <span className="font-extrabold bg-linear-to-r from-accent via-red-400 to-accent bg-clip-text text-transparent">reflexiones</span> sobre desarrollo de software, diseño y tecnología.
            </p>
          </FadeIn>
        ) : null}

        {displayPosts.length === 0 ? (
          <div className="rounded-3xl border border-foreground/8 bg-background p-10 text-center sm:p-14">
            <p className="mx-auto max-w-[40ch] text-[16px] leading-[1.5] tracking-tight text-foreground/65">
              No hay posts publicados aún.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-7">
            {displayPosts.map((post, index) => (
              <BlogCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        )}

        {maxItems && posts.length > maxItems ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/blog"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              Ver todos los posts
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function BlogCard({ post, index }: { post: BlogPostMeta; index: number }): ReactNode {
  const formattedDate = new Date(post.date).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <FadeIn delay={Math.min(index * 0.06, 0.3)}>
      <Link
        href={`/blog/${post.slug}`}
        className="project-card group flex flex-col overflow-hidden rounded-3xl border border-foreground/8 bg-background"
      >
        {/* Imagen */}
        {post.image ? (
          <div className="relative aspect-video w-full overflow-hidden border-b border-foreground/8 bg-foreground/5">
            {post.image.endsWith('.jpg') || post.image.endsWith('.png') ? (
              <img
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority={index < 2}
              />
            )}
          </div>
        ) : (
          <div className="flex aspect-video items-center justify-center border-b border-foreground/8 bg-foreground/5">
            <span className="text-foreground/30">Sin imagen</span>
          </div>
        )}

        {/* Contenido */}
        <div className="flex flex-col gap-3 p-4 sm:p-5">
          <header className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/4 px-2.5 py-0.5 text-[11px] font-medium tracking-tight text-foreground/70">
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              {post.category}
            </span>
            <span className="text-[11px] text-foreground/50">{post.readingTime} min</span>
          </header>

          <h3 className="text-[18px] font-semibold leading-tight tracking-tight text-foreground sm:text-[20px]">
            {post.title}
          </h3>

          <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
            {post.excerpt}
          </p>

          <div className="mt-2 text-[12px] text-foreground/50">{formattedDate}</div>
        </div>
      </Link>
    </FadeIn>
  );
}
