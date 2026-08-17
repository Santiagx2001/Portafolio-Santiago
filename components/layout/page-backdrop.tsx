"use client";

import type { ReactNode } from "react";
import dynamic from "next/dynamic";

const ShaderFlow = dynamic(() => import("../shaders/shader-flow").then((m) => m.ShaderFlow), {
  ssr: false,
  loading: () => null,
});

export function PageBackdrop(): ReactNode {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-225 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-50 md:opacity-100">
        <ShaderFlow
          brightness={2}
          iterations={10}
          flowSpeed={[0, 0.1]}
          colorLowA={[0.3, 0.03, 0.04]}
          colorHighA={[0.91, 0.098, 0.114]}
        />
      </div>
    </div>
  );
}