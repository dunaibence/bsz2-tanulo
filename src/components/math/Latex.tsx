import { useMemo } from "react";
import katex from "katex";

interface LatexProps {
  /** LaTeX forrás. */
  children: string;
  /** Blokk (kiemelt, középre) vagy inline render. */
  block?: boolean;
}

/**
 * KaTeX-render hibatűrő fallbackkel: ha a forrás hibás, a nyers szöveget
 * mutatjuk piros jelzéssel, nem dobunk kivételt (a tartalom használható marad).
 */
export function Latex({ children, block = false }: LatexProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(children, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return null;
    }
  }, [children, block]);

  if (html === null) {
    return (
      <code style={{ color: "var(--c-danger)" }} title="LaTeX render hiba">
        {children}
      </code>
    );
  }

  const Tag = block ? "div" : "span";
  return (
    <Tag
      className={block ? "math-block" : "math-inline"}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
