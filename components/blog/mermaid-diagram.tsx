"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import mermaid from "mermaid";
import { Maximize2, Minimize2, ZoomIn, ZoomOut } from "lucide-react";

interface MermaidDiagramProps {
  chart: string;
  id?: string;
}

mermaid.initialize({
  startOnLoad: false,
  theme: "neutral",
  securityLevel: "loose",
  fontFamily: "inherit",
  flowchart: {
    useMaxWidth: false,
    htmlLabels: true,
    curve: "basis",
    padding: 20,
    nodeSpacing: 40,
    rankSpacing: 60,
  },
  mindmap: {
    useMaxWidth: false,
    padding: 20,
  },
});

export function MermaidDiagram({ chart, id }: MermaidDiagramProps): ReactNode {
  const containerRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<ShadowRoot | null>(null);
  const [zoom, setZoom] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Crear shadow DOM si no existe
    if (!shadowRef.current) {
      shadowRef.current = containerRef.current.attachShadow({ mode: "open" });
    }

    const renderDiagram = async () => {
      try {
        setError(null);
        const diagramId = `mermaid-${id || Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const { svg } = await mermaid.render(diagramId, chart);
        
        if (shadowRef.current) {
          shadowRef.current.innerHTML = `
            <style>
              :host {
                display: block;
              }
              svg {
                max-width: 100%;
                height: auto;
                display: block;
              }
            </style>
            ${svg}
          `;
        }
      } catch (err) {
        console.error("Mermaid render error:", err);
        setError(err instanceof Error ? err.message : "Error desconocido");
        if (shadowRef.current) {
          shadowRef.current.innerHTML = `
            <style>
              :host { display: block; }
              pre {
                color: #ef4444;
                padding: 1rem;
                background: #fef2f2;
                border-radius: 0.5rem;
                border: 1px solid #fecaca;
                font-size: 0.875rem;
                margin: 0;
              }
            </style>
            <pre>Error al renderizar diagrama: ${err instanceof Error ? err.message : "Error desconocido"}</pre>
          `;
        }
      }
    };

    renderDiagram();
  }, [chart, id]);

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.25, 3));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.25, 0.5));
  const handleReset = () => setZoom(1);

  return (
    <div className="my-8">
      {/* Controles */}
      <div className="mb-3 flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={handleZoomOut}
          className="inline-flex items-center gap-1 rounded-md border border-foreground/10 bg-foreground/5 px-2 py-1 text-xs text-foreground/70 transition-colors hover:bg-foreground/10 disabled:opacity-50"
          disabled={zoom <= 0.5}
          aria-label="Reducir zoom"
        >
          <ZoomOut className="h-3 w-3" />
        </button>
        <span className="min-w-[3rem] text-center text-xs text-foreground/70" aria-label={`Zoom actual: ${Math.round(zoom * 100)}%`}>
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          onClick={handleZoomIn}
          className="inline-flex items-center gap-1 rounded-md border border-foreground/10 bg-foreground/5 px-2 py-1 text-xs text-foreground/70 transition-colors hover:bg-foreground/10 disabled:opacity-50"
          disabled={zoom >= 3}
          aria-label="Aumentar zoom"
        >
          <ZoomIn className="h-3 w-3" />
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 rounded-md border border-foreground/10 bg-foreground/5 px-2 py-1 text-xs text-foreground/70 transition-colors hover:bg-foreground/10"
          aria-label="Resetear zoom"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="inline-flex items-center gap-1 rounded-md border border-foreground/10 bg-foreground/5 px-2 py-1 text-xs text-foreground/70 transition-colors hover:bg-foreground/10"
          aria-label={expanded ? "Contraer diagrama" : "Expandir diagrama"}
        >
          {expanded ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
        </button>
      </div>

      {/* Contenedor del diagrama con shadow DOM */}
      <div
        className={`overflow-auto rounded-lg border border-foreground/10 bg-foreground/5 transition-all ${
          expanded ? "p-8" : "p-4"
        }`}
        style={{
          maxHeight: expanded ? "800px" : "400px",
        }}
        role="img"
        aria-label="Diagrama Mermaid"
      >
        {error ? (
          <div className="text-sm text-foreground/60">
            <p className="mb-2 text-red-400">Error al renderizar el diagrama</p>
            <pre className="overflow-x-auto rounded bg-foreground/5 p-3 text-xs">
              <code>{chart}</code>
            </pre>
          </div>
        ) : (
          <div
            className="flex justify-center transition-transform"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "top center",
            }}
          >
            <div ref={containerRef} />
          </div>
        )}
      </div>
    </div>
  );
}
