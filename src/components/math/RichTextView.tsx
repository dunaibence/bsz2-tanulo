import { Fragment, type ReactNode } from "react";
import type { RichText } from "../../content/types";
import { Latex } from "./Latex";
import { GlossaryTerm } from "../glossary";
import { findFirstAuto } from "../../content/autoGlossary";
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

/**
 * Sima (jelölés nélküli) szövegdarab renderelése: az ismert fogalmak első
 * előfordulását automatikus tooltip-hivatkozássá alakítja. A `used` halmaz
 * fältönként (RichTextView-példányonként) közös, hogy egy fogalom csak
 * egyszer linkelődjön.
 */
function renderPlain(
  text: string,
  keyPrefix: string,
  used: Set<string>,
): ReactNode[] {
  const out: ReactNode[] = [];
  let cursor = 0;
  // Iteratívan keressük a következő auto-fogalmat a maradék szövegben.
  for (;;) {
    const rest = text.slice(cursor);
    const hit = findFirstAuto(rest, used);
    if (!hit) break;
    if (hit.index > 0) {
      out.push(
        <Fragment key={`${keyPrefix}-p${cursor}`}>
          {rest.slice(0, hit.index)}
        </Fragment>,
      );
    }
    used.add(hit.key);
    out.push(
      <GlossaryTerm
        key={`${keyPrefix}-a${cursor + hit.index}`}
        termKey={hit.key}
        display={hit.matched}
      />,
    );
    cursor += hit.index + hit.length;
  }
  if (cursor < text.length) {
    out.push(
      <Fragment key={`${keyPrefix}-p${cursor}`}>{text.slice(cursor)}</Fragment>,
    );
  }
  return out;
}

function renderText(
  value: string,
  keyPrefix: string,
  used: Set<string> | null,
): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  // Helyi regex példány: a `renderText` rekurzívan hívja önmagát (bővítésnél),
  // ezért nem szabad megosztott `lastIndex`-szel dolgozni.
  const tokenRe = new RegExp(TOKEN_SRC, "g");

  while ((m = tokenRe.exec(value)) !== null) {
    if (m.index > last) {
      const chunk = value.slice(last, m.index);
      if (used) {
        out.push(...renderPlain(chunk, `${keyPrefix}-t${last}`, used));
      } else {
        out.push(<Fragment key={`${keyPrefix}-t${last}`}>{chunk}</Fragment>);
      }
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
          {renderText(m[2], `${keyPrefix}-b${m.index}`, used)}
        </strong>,
      );
    } else {
      // [[kulcs]] vagy [[kulcs|szöveg]] — kézi hivatkozás: jegyezzük fel, hogy
      // ugyanazt a fogalmat az auto-felismerő ne linkelje mégegyszer.
      used?.add(m[3]);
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
    const tail = value.slice(last);
    if (used) {
      out.push(...renderPlain(tail, `${keyPrefix}-t${last}`, used));
    } else {
      out.push(<Fragment key={`${keyPrefix}-t${last}`}>{tail}</Fragment>);
    }
  }
  return out;
}

/**
 * RichText renderelése: sima string vagy text/math szegmensek keveréke.
 * A math szegmensek inline KaTeX-szel jelennek meg; a sima szövegben a
 * `**...**` kiemelés és a `[[...]]` fogalom-hivatkozás is működik.
 */
/**
 * @param autoGlossary Ha `true` (alap), a magyarázó prózában az ismert
 *   fogalmak első előfordulása automatikus tooltip-hivatkozás lesz. Címeknél
 *   (definíció-cím, tétel-név, gráf-cím) `false`, hogy ne linkeljen önmagára
 *   és ne törje a szűk elrendezést.
 */
export function RichTextView({
  value,
  autoGlossary = true,
}: {
  value: RichText;
  autoGlossary?: boolean;
}) {
  // Fältönként közös: egy fogalom csak az első előfordulásnál linkelődik.
  // `null` = kikapcsolt auto-felismerés (címeknél).
  const used = autoGlossary ? new Set<string>() : null;
  if (typeof value === "string") {
    return <>{renderText(value, "s", used)}</>;
  }
  return (
    <>
      {value.map((seg, i) => (
        <Fragment key={i}>
          {seg.kind === "math" ? (
            <Latex>{seg.value}</Latex>
          ) : (
            renderText(seg.value, `seg${i}`, used)
          )}
        </Fragment>
      ))}
    </>
  );
}
