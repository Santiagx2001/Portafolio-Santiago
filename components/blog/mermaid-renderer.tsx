"use client";

import { useEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { MermaidDiagram } from "@/components/blog/mermaid-diagram";

interface MermaidRendererProps {
  htmlContent: string;
}

export function MermaidRenderer({ htmlContent }: MermaidRendererProps): ReactNode {
  useEffect(() => {
    // Buscar todos los placeholders de Mermaid
    const containers = document.querySelectorAll('[data-mermaid-container]');
    
    containers.forEach((container) => {
      const chart = decodeURIComponent(container.getAttribute('data-mermaid-chart') || '');
      const id = container.getAttribute('data-mermaid-container') || '';
      
      if (chart && container) {
        // Limpiar el contenedor
        container.innerHTML = '';
        
        // Crear un div para el componente React
        const rootDiv = document.createElement('div');
        container.appendChild(rootDiv);
        
        // Renderizar el componente MermaidDiagram
        const root = createRoot(rootDiv);
        root.render(<MermaidDiagram chart={chart} id={id} />);
      }
    });
  }, [htmlContent]);

  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
}
