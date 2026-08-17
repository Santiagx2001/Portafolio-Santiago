import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { MermaidRenderer } from "@/components/blog/mermaid-renderer";
import { createMetadata } from "@/lib/metadata";
import { getPostBySlug, getAllPosts } from "@/lib/blog/posts";
import { processMarkdown, extractMermaidBlocks, insertMermaidDiagrams } from "@/lib/mdx/processor";
import "@/styles/blog-content.css";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({ params }: Props): Promise<ReactNode> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.date).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Extraer bloques mermaid antes de procesar
  const { processed: contentWithoutMermaid, mermaidBlocks } = extractMermaidBlocks(post.content);
  
  // Procesar el markdown con remark/rehype
  const htmlContent = await processMarkdown(contentWithoutMermaid);
  
  // Insertar los placeholders de Mermaid en el HTML
  const finalHtml = insertMermaidDiagrams(htmlContent, mermaidBlocks);

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <article className="mx-auto w-full max-w-275 px-6 pt-44 pb-16 sm:px-10 sm:pt-100 sm:pb-20">
        <FadeIn className="flex flex-col gap-8">
          {/* Header */}
          <header className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/4 px-3 py-1 text-[12px] font-medium tracking-tight text-foreground/70">
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                {post.category}
              </span>
              <span className="text-[14px] text-foreground/50">{post.readingTime} min de lectura</span>
            </div>

            <h1 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              {post.title}
            </h1>

            <p className="text-[18px] leading-[1.5] tracking-tight text-foreground/65 sm:text-[20px]">
              {post.excerpt}
            </p>

            <div className="text-[14px] text-foreground/50">{formattedDate}</div>
          </header>

          {/* Imagen destacada */}
          {post.image && (
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-foreground/8 bg-foreground/5">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1024px"
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {/* Contenido */}
          <div className="blog-content">
            <MermaidRenderer htmlContent={finalHtml} />
          </div>
        </FadeIn>
      </article>
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
