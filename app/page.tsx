import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
import { QuoteLoop } from "@/components/hero/quote-loop";
import { Projects } from "@/components/projects/projects";
import { BlogList } from "@/components/blog/blog-list";
import { createMetadata, siteConfig } from "@/lib/metadata";
import { getAllPosts } from "@/lib/blog/posts";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Portafolio | Santiago Salazar",
  description: `Bienvenido a ${siteConfig.name}. ${siteConfig.description}`,
  path: "/",
});

export default function HomePage(): ReactNode {
  const posts = getAllPosts();

  return (
    <main id="main-content" className="flex flex-1 flex-col gap-20 sm:gap-28">
      <Hero />
      <QuoteLoop />
      <Projects withHeadline viewMoreVisible />
      <BlogList posts={posts} withHeadline maxItems={3} />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
