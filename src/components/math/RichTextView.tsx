import { Fragment, type ReactNode } from "react";
import type { RichText } from "../../content/types";
import { Latex } from "./Latex";
import { GlossaryTerm } from "../glossary";
import "./math.css";

/**
 * Sima szöveg renderelése három jelöléssel:
 *  - `$...$`          → inline LaTeX (KaTeX), pl. `$\lambda_G(s,t)$`
 *  - `**kiemelés**`  → félkövér kulcsszó (<strong class="rt-key">)
 *  - `[[kulcs]]` vagy `[[kulcs|megjelenített szöveg]]` → fogalom-hivatkozás
 *    (szaggatott aláhúzás + tooltip; lásd GlossaryTerm).
 *
 * A mintákat egyetlen reguláris kifejezéssel, sorrendtartón dolgozzuk fel.
 */
const TOKEN_SRC =
  /\$([^$]+)\$|\*\*([^*]+)\*\*|\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/
    .source;

function renderText(value: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  // Helyi regex példány: a `renderText` rekurzívan hívja önmagát (bővítésnél),
  // ezért nem szabad megosztott `lastIndex`-szel dolgozni.
  const tokenRe = new RegExp(TOKEN_SRC, "g");

  while ((m = tokenRe.exec(value)) !== null) {
    if (m.index > last) {
      out.push(
        <Fragment key={`${keyPrefix}-t${last}`}>
          {value.slice(last, m.index)}
        </Fragment>,
      );
    }

    if (m[1] !== undefined) {
      // $...$ inline LaTeX
      out.push(<Latex key={`${keyPrefix}-m${m.index}`}>{m[1]}</Latex>);
    } else if (m[2] !== undefined) {
      // **kiemelés**
      // A bővebb tartalmat újra parse-oljuk, hogy a benne lévő `$...$` és
      // `[[...]]` jelölések is működjenek (pl. **[[gallai|Gallai tétele]]**).
      out.push(
        <strong key={`${keyPrefix}-b${m.index}`} className="rt-key">
          {renderText(m[2], `${keyPrefix}-b${m.index}`)}
        </strong>,
      );
    } else {
      // [[kulcs]] vagy [[kulcs|szöveg]]
      out.push(
        <GlossaryTerm
          key={`${keyPrefix}-g${m.index}`}
          termKey={m[3]}
          display={m[4]}
        />,
      );
    }
    last = tokenRe.lastIndex;
  }

  if (last < value.length) {
    out.push(
      <Fragment key={`${keyPrefix}-t${last}`}>{value.slice(last)}</Fragment>,
    );
  }
  return out;
}

/**
 * RichText renderelése: sima string vagy text/math szegmensek keveréke.
 * A math szegmensek inline KaTeX-szel jelennek meg; a sima szövegben a
 * `**...**` kiemelés és a `[[...]]` fogalom-hivatkozás is működik.
 */
export function RichTextView({ value }: { value: RichText }) {
  if (typeof value === "string") {
    return <>{renderText(value, "s")}</>;
  }
  return (
    <>
      {value.map((seg, i) => (
        <Fragment key={i}>
          {seg.kind === "math" ? (
            <Latex>{seg.value}</Latex>
          ) : (
            renderText(seg.value, `seg${i}`)
          )}
        </Fragment>
      ))}
    </>
  );
}
