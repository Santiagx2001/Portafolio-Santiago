import { ContactCard } from "@/components/contact/contact-card";
import { BlogList } from "@/components/blog/blog-list";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import { getAllPosts } from "@/lib/blog/posts";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Blog",
  description: "Artículos sobre desarrollo de software, diseño y tecnología.",
  path: "/blog",
});

export default function BlogPage(): ReactNode {
  const posts = getAllPosts();

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-275 px-6 pt-44 pb-16 sm:px-10 sm:pt-100 sm:pb-20">
        <FadeIn className="flex flex-col items-center gap-5 text-center">
          <h1 className="font-serif text-3xl font-bold leading-[1.05] tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Notas de un desarrollador
          </h1>
          <p className="max-w-xl text-md leading-[1.4] tracking-tight text-foreground/65 sm:text-lg text-pretty">
            Comparto mis experiencias, aprendizajes y reflexiones sobre desarrollo de software, diseño y tecnología.
          </p>
        </FadeIn>
      </section>
      <BlogList posts={posts} eagerImages />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
