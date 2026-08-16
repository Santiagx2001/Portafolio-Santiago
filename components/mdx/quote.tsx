import type { ReactNode } from "react";

interface QuoteProps {
  children: ReactNode;
  author?: string;
}

export function Quote({ children, author }: QuoteProps): ReactNode {
  return (
    <blockquote className="my-8 border-l-4 border-accent pl-6 py-2">
      <p className="text-lg italic leading-relaxed text-foreground/80">
        {children}
      </p>
      {author && (
        <footer className="mt-3 text-sm text-foreground/60">
          — {author}
        </footer>
      )}
    </blockquote>
  );
}
