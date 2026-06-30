## Why

A BSZ2 (Bevezetés a számításelméletbe II.) szóbeli vizsgára jelenleg szétszórt PDF-ekből kell készülni: külön a tételsor, külön a formális kidolgozás, külön a szóbeli-optimalizált jegyzet. Nincs egységes, interaktív felület, ahol a tananyag (LaTeX képletekkel, gráf-ábrákkal) és az aktív gyakorlás (szúrópróba-kérdések, önteszt) egy helyen van. A tananyag ~90%-a gráfelmélet, ahol az interaktív vizualizáció (Dijkstra/BFS léptetése) érdemben javítja a megértést — ezt papíron nem lehet visszaadni.

Ez a change a **megalapozást** végzi el: a moduláris, hosszú távon bővíthető React-alkalmazás vázát és az első 1-2 mintatételt. A további 8 tétel tartalmi kidolgozása **külön proposal**-okban történik, ugyanerre a vázra építve.

## What Changes

- Új React + Vite + TypeScript alkalmazás létrehozása moduláris, feature-alapú mappastruktúrával, ami egységesen skálázódik 10 tételre.
- Tartalmi adatmodell (TypeScript típusok) egy tételhez: szóbeli nyitás, definíciók, tételek, bizonyítás-vázak, buktatók, szúrópróba-kérdések, gráf-ábrák. Egy tétel = egy adatmodul; új tétel hozzáadása csak adatfájl + regisztráció.
- **Tanulás** modul: tétel megjelenítése KaTeX-szel renderelt LaTeX képletekkel, strukturált szekciókkal és (ahol releváns) interaktív gráf-vizualizációval.
- **Gyakorlás** modul: a tételek szúrópróba-kérdéseiből épülő önteszt/flashcard felület önértékeléssel ("tudtam / nem tudtam").
- Újrafelhasználható gráf-vizualizációs komponensréteg (SVG-alapú), ami statikus és léptethető (algoritmus-animáció) ábrákat is támogat; tételenként eldöntve, hol kell interaktivitás.
- Alkalmazás-shell: navigáció, útvonalválasztás (Tanulás / Gyakorlás), elrendezés, téma és design-tokenek.
- Tartalmi induló halmaz: az **1. tétel** (Gráfelméleti alapfogalmak + Dijkstra) és a **2. tétel** (élszámbecslés, fák, feszítőfa + BFS) teljes kidolgozása mintaként.

Nem cél (ebben a change-ben): a 3–10. tétel tartalma, vizsga-szimulációs modul, perzisztens haladásmentés backenddel, hitelesítés.

## Capabilities

### New Capabilities
- `study-app-shell`: Az alkalmazás váza — projekt-scaffold (Vite/React/TS), útvonalkezelés, fő elrendezés, navigáció a modulok között, design-tokenek és téma.
- `topic-content-model`: A tétel-tartalom tipizált adatmodellje és a tételregiszter — egységes szerkezet, amire minden tétel (jelen és jövőbeli) épül.
- `learn-module`: A Tanulás nézet — egy tétel teljes megjelenítése LaTeX-renderrel és strukturált szekciókkal.
- `practice-module`: A Gyakorlás nézet — szúrópróba-kérdés alapú önteszt önértékeléssel.
- `graph-visualization`: Újrafelhasználható, SVG-alapú gráf-komponensréteg statikus és léptethető (algoritmus) ábrákhoz.

### Modified Capabilities
<!-- Nincs meglévő spec; ez a projekt első change-e. -->

## Impact

- **Új kód**: A repo gyökerében React/Vite/TS projekt (`src/`, `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`). Eddig csak `docs/` és `openspec/` létezett.
- **Függőségek**: React, React DOM, Vite, TypeScript, React Router, KaTeX (LaTeX render). Gráfokhoz saját SVG-komponensek (külső gráf-lib nélkül indulunk, hogy a vizuál teljesen kézben legyen).
- **Tartalmi forrás**: a `docs/` PDF-ek (tetelsor, kidolgozas_1/2, jegyzet) az 1–2. tétel adatfájljainak forrásai; a kód nem olvassa futásidőben.
- **DESIGN.md**: a meglévő, kód nélküli "Lumina" sablon felülvizsgálatra kerül; a tényleges design-tokeneket a `design.md` rögzíti.
- **Build/Deploy**: statikus build, később GitHub Pages-re tehető (a `docs/design-tools` README is ezt az irányt jelzi).
