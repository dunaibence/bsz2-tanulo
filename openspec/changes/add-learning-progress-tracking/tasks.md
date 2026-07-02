## 1. Haladás-állapot réteg (localStorage hook)

- [x] 1.1 `src/lib/useProgress.ts` — `Status = "known" | "unsure"`, `ProgressState = Record<topicId, Record<anchorId, Status>>`; olvasás/írás `localStorage`-ba (`bsz2:progress` kulcs), try/catch + memória-fallback privát módra
- [x] 1.2 Hook API: `get(anchorId)`, `cycle(anchorId)` (untouched → known → unsure → untouched), `reset(topicId)`, `summary` az aktuális tételre, `topicSummary(topicId, total)` a listához
- [x] 1.3 Több-tabos szinkron: `window` `storage` esemény figyelése, állapot újraolvasása
- [x] 1.4 Egységnyi ellenőrzés: cycle-sorrend helyes; hiányzó kulcs = üres; reset csak a megadott tételt törli

## 2. Elem-szintű jelölő komponens

- [x] 2.1 `src/features/learn/ProgressCheck.tsx` — 3-állapotú gomb (`untouched`/`known`/`unsure`), `aria-label` + `aria-pressed`/állapot, billentyűzet-elérhető
- [x] 2.2 Stílus: alapból halvány, hoverre/aktív állapotban hangsúlyos; `known` = accent/indigo, `unsure` = sárga; `prefers-reduced-motion` tisztelet
- [x] 2.3 A gomb a `def__term` / `thm__name` fejsorába kerül, a `data-scroll-anchor` elem struktúráját NEM bontva

## 3. Beépítés a tartalom-szekciókba

- [x] 3.1 `TopicSections.tsx` — `DefinitionList`, `TheoremList`, `PitfallList` megkapja a `topicId`-t (vagy a hookot) és minden elemhez rendereli a `ProgressCheck`-et a meglévő `def-i`/`thm-i`/`pitfall-i` horgonykulccsal
- [x] 3.2 Ellenőrzés: hivatalos ↔ egyszerű nézetváltás után a jelölések megmaradnak és a scroll nem ugrik el (horgonyok sértetlenek)
- [x] 3.3 A gráf-vizualizációs szekció NEM kap jelölőt

## 4. TOC szekció-számláló

- [x] 4.1 `TableOfContents.tsx` — `TocEntry` kiegészítése opcionális `{ known, unsure, total }` mezővel; a `variant`-hoz igazodó arány-megjelenítés (`4/7` + unsure-pötty)
- [x] 4.2 `TopicDetail.tsx` — a TOC-építésnél a szekció elemszámai (`definitions`/`theorems`/`pitfalls`) alapján számolt aggregátum átadása; a `graph` szekció számláló nélkül
- [x] 4.3 Ellenőrzés: jelölés módosítása azonnal frissíti a TOC arányt

## 5. Tétellista összesített haladás

- [x] 5.1 `LearnList.tsx` — kész tétel-kártyákon kompakt haladás-jelző (gyűrű vagy sáv + %), a `topicSummary` alapján; `known` = 1.0, `unsure` = 0.5 súly
- [x] 5.2 Érintetlen tétel = nulla/üres jelző, félrevezetés nélkül; planned tételen nincs jelző

## 6. Haladás visszaállítása

- [x] 6.1 A tételoldalon diszkrét „Haladás visszaállítása" művelet (pl. a view-switcher panel közelében vagy a pager mellett), megerősítéssel
- [x] 6.2 Ellenőrzés: reset csak az aktuális tételt nullázza, más tételek adata megmarad

## 7. Záró ellenőrzés

- [x] 7.1 `npx tsc -p tsconfig.app.json --noEmit` hibamentes
- [x] 7.2 Vizuális próba egy kész tételen: jelölés körbejár, TOC-arány frissül, nézetváltás nem ugrik, tétellista-% helyes, több-tab sync, privát mód (localStorage tiltva) nem omlik össze
