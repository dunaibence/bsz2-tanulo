/*
 * Automatikus fogalom-felismerés a sima szövegben.
 *
 * A `RichTextView` ezt használja: a `$...$` és a kézi `[[...]]` jelölések
 * feldolgozása UTÁN maradó nyers szövegdarabokban felismeri az ismert
 * fogalmakat, és tooltipes hivatkozássá alakítja őket — kézi jelölés nélkül.
 *
 * Óvatos, hogy ne linkeljen túl:
 *  - rövid, gyakori közszavakat kizárunk (út, kör, fa, séta, gráf, folyam…),
 *  - matek-szimbólumot tartalmazó neveket kizárunk (χ(G), λ_G(s,t)…),
 *  - fältönként (RichTextView-példányonként) minden fogalmat CSAK EGYSZER,
 *    az első előfordulásnál linkelünk.
 */
import { glossary } from "./glossary";

/** Túl gyakori / túl rövid kulcsok — ezeket sosem linkeljük automatikusan. */
const BLOCKLIST = new Set([
  "graf", // "gráf" — túl gyakori (de "egyszerű gráf", "részgráf" mehet)
  "seta",
  "ut",
  "kor",
  "fa",
  "level", // "levél"
  "folyam",
  "halozat", // "hálózat"
  "relaxalas",
  "szomszedsag",
]);

/** Csak betű (Unicode) — a magyar ékezetekre is igaz. */
const LETTER = "\\p{L}";
const LOWER = "\\p{Ll}";

/** Regex-escape a fogalom-kifejezéshez. */
function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Egy fogalomból linkelhető kifejezés(ek): a `term` a vessző és a
 * zárójel előtti része, plusz a zárójeles rövidítés (pl. "(BFS)").
 * A matek-szimbólumos részeket eldobjuk.
 */
function phrasesFor(term: string): string[] {
  const beforeComma = term.split(",")[0].trim();
  const phrases: string[] = [];

  const parenMatch = beforeComma.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (parenMatch) {
    phrases.push(parenMatch[1].trim()); // "szélességi bejárás"
    phrases.push(parenMatch[2].trim()); // "BFS"
  } else {
    phrases.push(beforeComma);
  }

  // Csak olyan kifejezés maradhat, ami tényleg előfordulhat prózában:
  // betűkből (+ szóköz/kötőjel) áll, és elég hosszú a félreértéshez.
  return phrases.filter((p) => {
    if (p.length < 5) return false; // rövid közszavak kizárva
    if (/[$_(){}\d]/.test(p)) return false; // matek/szimbólum kizárva
    if (!/[\p{L}]/u.test(p)) return false;
    return true;
  });
}

export interface AutoTerm {
  key: string;
  phrase: string;
  /** Előre lefordított kereső regex (globális, unicode, kis/nagybetű-független). */
  re: RegExp;
}

/**
 * Az auto-linkelhető fogalmak listája, kifejezés-hossz szerint csökkenő
 * sorrendben (hogy a hosszabb, specifikusabb név nyerjen azonos pozíción).
 * A regex a kifejezés után megenged egy magyar toldalékot (kisbetűk), így
 * "izomorfia" → "izomorfiát" is találat, és a toldalék is a linkbe kerül.
 */
export const autoTerms: AutoTerm[] = (() => {
  const list: AutoTerm[] = [];
  for (const [key, entry] of Object.entries(glossary)) {
    if (BLOCKLIST.has(key)) continue;
    for (const phrase of phrasesFor(entry.term)) {
      const src = `(?<![${LETTER}])(${escapeRe(phrase)}${LOWER}*)(?![${LETTER}])`;
      list.push({ key, phrase, re: new RegExp(src, "giu") });
    }
  }
  // Hosszabb kifejezés előre.
  return list.sort((a, b) => b.phrase.length - a.phrase.length);
})();

export interface AutoHit {
  index: number;
  length: number;
  key: string;
  /** A ténylegesen illesztett szöveg (a toldalékkal együtt) — ez lesz a link szövege. */
  matched: string;
}

/**
 * Megkeresi a legkorábbi (azonos pozíción a leghosszabb) olyan fogalmat a
 * szövegben, amelyet még nem használtunk fel (`used`). `null`, ha nincs.
 */
export function findFirstAuto(
  text: string,
  used: Set<string>,
): AutoHit | null {
  let best: AutoHit | null = null;
  for (const t of autoTerms) {
    if (used.has(t.key)) continue;
    t.re.lastIndex = 0;
    const m = t.re.exec(text);
    if (!m) continue;
    const hit: AutoHit = {
      index: m.index,
      length: m[1].length,
      key: t.key,
      matched: m[1],
    };
    if (
      best === null ||
      hit.index < best.index ||
      (hit.index === best.index && hit.length > best.length)
    ) {
      best = hit;
    }
  }
  return best;
}
