import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import rehypePrettyCode from "rehype-pretty-code";
import type { Nodes } from "hast";

/**
 * MDX Processor con soporte GFM completo
 * 
 * Convierte Markdown a HTML con:
 * - GitHub Flavored Markdown (tablas, task lists, strikethrough, autolinks)
 * - Syntax highlighting con rehype-pretty-code
 * - Preserva bloques mermaid como placeholders para renderizado en cliente
 */
export async function processMarkdown(content: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypePrettyCode, {
      theme: "github-dark",
      keepBackground: true,
      onVisitLine(node: Nodes) {
        // Prevent lines from collapsing
        if (node.type === "element" && node.children.length === 0) {
          node.children = [{ type: "text", value: " " }];
        }
      },
      onVisitHighlightedLine(node: Nodes) {
        if (node.type === "element") {
          node.properties.className = ["line--highlighted"];
        }
      },
      onVisitHighlightedWord(node: Nodes) {
        if (node.type === "element") {
          node.properties.className = ["word--highlighted"];
        }
      },
    } as any)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(content);

  return String(result);
}

/**
 * Extrae bloques mermaid del contenido antes de procesar
 * Los reemplaza con placeholders que se renderizarán en cliente
 */
export function extractMermaidBlocks(content: string): {
  processed: string;
  mermaidBlocks: { id: string; chart: string }[];
} {
  const mermaidBlocks: { id: string; chart: string }[] = [];
  let blockIndex = 0;

  // Detectar bloques ```mermaid ... ```
  const mermaidRegex = /```mermaid\n([\s\S]*?)```/g;
  
  const processed = content.replace(mermaidRegex, (_match, chart) => {
    const id = `mermaid-${blockIndex++}`;
    mermaidBlocks.push({ id, chart: chart.trim() });
    // Retornar un div único que será reemplazado
    return `<div data-mermaid-placeholder="${id}"></div>`;
  });

  return { processed, mermaidBlocks };
}

/**
 * Inserta los diagramas Mermaid en sus posiciones correctas dentro del HTML
 */
export function insertMermaidDiagrams(
  htmlContent: string,
  mermaidBlocks: { id: string; chart: string }[]
): string {
  let result = htmlContent;
  
  for (const block of mermaidBlocks) {
    const placeholder = `<div data-mermaid-placeholder="${block.id}"></div>`;
    const replacement = `<div data-mermaid-container="${block.id}" data-mermaid-chart="${encodeURIComponent(block.chart)}"></div>`;
    result = result.replace(placeholder, replacement);
  }
  
  return result;
}
