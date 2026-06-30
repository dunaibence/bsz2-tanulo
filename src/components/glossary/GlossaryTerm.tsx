import { Link } from "react-router-dom";
import { getGlossary } from "../../content/glossary";
import "./glossary.css";

/**
 * Fogalom-hivatkozás: szaggatott aláhúzású kifejezés, amely egérrel ráhúzva
 * (vagy fókuszálva) rövid magyarázatot mutat egy tooltipben. Ha a fogalmat
 * egy konkrét tétel dolgozza ki, a tooltip „Megnyitás” linket is ad oda.
 *
 * Használat a szövegben: `[[kulcs]]` vagy `[[kulcs|megjelenített szöveg]]`.
 */
export function GlossaryTerm({
  termKey,
  display,
}: {
  termKey: string;
  display?: string;
}) {
  const entry = getGlossary(termKey);

  // Ismeretlen kulcs: ne törjünk el, mutassuk a nyers szöveget.
  if (!entry) {
    return <>{display ?? termKey}</>;
  }

  const label = display ?? entry.term;
  const href = entry.topicId
    ? `/tanulas/${entry.topicId}#${entry.anchor ?? "definiciok"}`
    : undefined;

  return (
    <span className="glossary-term" tabIndex={0}>
      <span className="glossary-term__label">{label}</span>
      <span className="glossary-term__tip" role="tooltip">
        <span className="glossary-term__name">{entry.term}</span>
        <span className="glossary-term__desc">{entry.short}</span>
        {href && (
          <Link className="glossary-term__link" to={href}>
            Megnyitás a(z) {entry.topicId}. tételben →
          </Link>
        )}
      </span>
    </span>
  );
}
