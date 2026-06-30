## 1. Projekt-scaffold

- [x] 1.1 Vite + React + TypeScript projekt inicializálása a repo gyökerében (`package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`)
- [x] 1.2 Függőségek hozzáadása: `react`, `react-dom`, `react-router-dom`, `katex`; dev: `vite`, `typescript`, `@vitejs/plugin-react`, `@types/*`
- [x] 1.3 `.gitignore` kiegészítése (`node_modules`, `dist`); `npm run dev` és `npm run build` ellenőrzése hibamentesre

## 2. Design-tokenek és stílus-alap

- [x] 2.1 `src/styles/tokens.css` — szín-, tipográfia-, térköz-tokenek CSS custom property-ként, szemantikus z-index skála; világos, magas-kontraszt akadémiai paletta egyetlen accenttel
- [x] 2.2 `src/styles/global.css` — alap reset, törzsszöveg ≥4.5:1 kontraszt, `prefers-reduced-motion` alap, KaTeX import
- [x] 2.3 UI primitívek (`src/components/ui/`): gomb, kártya, badge, layout-konténer — tokenekre hivatkozva

## 3. Tartalom-adatmodell és regiszter

- [ ] 3.1 `src/content/types.ts` — `Topic`, `Definition`, `Theorem`, `Proof`, `Pitfall`, `QuizQuestion`, `GraphSpec` típusok; `status: 'ready' | 'planned'`
- [ ] 3.2 `src/content/registry.ts` — tételregiszter: sorrendezett lista + id alapú lekérés; placeholder bejegyzések a 3–10. tételhez `status: 'planned'`
- [ ] 3.3 Egységnyi ellenőrzés: regiszter visszaad ismeretlen id-re egyértelmű jelzést, és listázza a 10 tételt

## 4. Alkalmazás-shell és útvonalak

- [ ] 4.1 `src/app/` — `App`, router beállítása (`/`, `/tanulas`, `/tanulas/:id`, `/gyakorlas`), 404 nézet
- [ ] 4.2 Fő elrendezés + navigáció (Tanulás / Gyakorlás) aktív állapot jelzéssel, konzisztens minden nézetben
- [ ] 4.3 Kezdő (Home) nézet: rövid bevezető + belépés a két modulba

## 5. Matematika-megjelenítés (KaTeX)

- [ ] 5.1 `src/components/math/Latex.tsx` — soron belüli és blokk LaTeX render KaTeX-szel, hibatűrő fallback
- [ ] 5.2 Vizuális ellenőrzés: tesztképletek (szumma/kézfogás-lemma, halmaz- és indexjelölés, görög betűk) helyesen renderelnek

## 6. Gráf-vizualizációs réteg

- [ ] 6.1 `src/components/graph/GraphCanvas.tsx` — adat-vezérelt SVG gráf: csúcsok (pozíció+címke), élek (irányított/irányítatlan, súlyozott), csúcs/él kiemelés-állapotok, viewBox skálázás
- [ ] 6.2 `src/components/graph/StepPlayer.tsx` — lépés-állapotok tömbjének vezérlése: előre / vissza / reset + lépésmagyarázat; `prefers-reduced-motion` esetén azonnali állapotváltás
- [ ] 6.3 `src/lib/dijkstra.ts` és `src/lib/bfs.ts` — tiszta lépés-generátorok (állapotok sorozata az algoritmus lépéseihez)

## 7. Tanulás modul

- [ ] 7.1 `src/features/learn/` — tétellista nézet (sorszám, cím, kidolgozottsági állapot jelzése)
- [ ] 7.2 Tétel részletes nézet: szekciók (szóbeli nyitás, definíciók, tételek+intuíció, bizonyítás-vázak, buktatók) olvasható hierarchiában, `Latex`-szel
- [ ] 7.3 Gráf-vizualizáció beágyazása a releváns szekcióba; `planned` tétel placeholder állapota

## 8. Gyakorlás modul

- [ ] 8.1 `src/features/practice/` — kérdéskészlet összeállítása a regiszterből (összes tétel / egy tétel kiválasztása)
- [x] 8.2 Flashcard-folyamat: kérdés → válasz felfedése → önértékelés („tudtam” / „nem tudtam”) → következő (középre zárt fókusz-mód + billentyűparancsok: Szóköz=felfedés, 1/2=értékelés)
- [ ] 8.3 Kör végi összegzés + a "nem tudtam" kérdések célzott ismétlése

## 9. Tartalom: 1. és 2. tétel

- [ ] 9.1 `src/content/topics/topic-01.ts` — Gráfelméleti alapfogalmak + Dijkstra: definíciók, tételek, bizonyítás-vázak, buktatók, szúrópróba-kérdések (a `docs/` kidolgozásokból), Dijkstra léptethető gráf-spec
- [ ] 9.2 `src/content/topics/topic-02.ts` — Élszámbecslés, fák, feszítőfa + BFS: teljes tartalom + BFS léptethető gráf-spec + "fa vs. nem-fa" statikus ábra
- [ ] 9.3 Mindkét tétel regisztrálása `status: 'ready'`-ként

## 10. Verifikáció

- [ ] 10.1 `npm run build` hibamentes (TS típusellenőrzés zöld)
- [x] 10.2 Böngészős kézi/screenshot ellenőrzés: 1–2. tétel képletei és gráf-léptetése helyesen jelenik meg, navigáció és gyakorlás működik, kontraszt és reszponzivitás rendben (+ dok-elrendezés sticky TOC scroll-spy-jal, tartalomtípus-színkód, slop-detektor 0 találat)
- [ ] 10.3 `openspec validate bootstrap-bsz2-study-app` lefut hiba nélkül
