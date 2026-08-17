"use client";

import { Mail } from "lucide-react";
import type { ReactNode } from "react";

export function ContactButton(): ReactNode {
  const handleClick = (): void => {
    const target = document.getElementById("contacto");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Ir a la sección de contacto"
      className="focus-ring relative inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
    >
      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>Contacto</span>
    </button>
  );
}
