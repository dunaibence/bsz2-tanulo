## Why

Szóbeli vizsgára készülve a felhasználónak követnie kell, hogy egy tételen belül **melyik konkrét fogalmat / tételt érti már**, és melyik szorul még átnézésre. Egy tétel (pl. 1. tétel) sok különálló egységből áll — gráf, egyszerű gráf, komplementer, izomorfia, részgráf, feszített részgráf, élsorozat, séta, út, kör, összefüggőség, komponens, Dijkstra — ezek jelenleg egyben, jelöletlenül állnak. Nincs mód arra, hogy a tanuló elemenként kipipálja, mit tud, így ismétléskor újra az egészet kell átfutnia, és nem látja, hol tart.

A cél egy súrlódásmentes, offline (localStorage-alapú, backend nélküli) **haladás-követés**, ami elemenként rögzíti a megértést, és több szinten vizuálisan visszajelzi, hol tart a tanuló.

## What Changes

- **Elem-szintű megértés-jelölés**: minden definíció, tétel és buktató mellé kerül egy kis, 3-állapotú jelölő (üres → „értem" → „bizonytalan" → üres). Az állapot elemenként, tételenként mentődik `localStorage`-ba.
- **Metakognitív 3-fokú skála** bináris helyett: `known` („értem") és `unsure` („bizonytalan, nézd át"), a hiányzó érték = még nem néztem. A „bizonytalan" halmaz később szűrt ismétlés-nézet alapja lehet.
- **TOC szekció-számláló**: a „Ezen az oldalon" oldalsávban minden szekció (Definíciók, Tételek, Vizsgán figyelj) mellett megjelenik a `megértett/összes` arány (pl. `3/7`), így görgetés közben is látszik az előrehaladás.
- **Tétellista összesített haladás**: a Tanulás lista minden kész tétel-kártyáján egy kompakt haladás-jelző (pl. gyűrű vagy sáv + %) mutatja, hány egységet jelölt már megértettnek a tanuló az adott tételben.
- **Több-tabos szinkron**: a `storage` esemény révén két nyitott fül között konzisztens az állapot.
- **Adat-visszaállítás**: tételenként „Haladás visszaállítása" lehetőség.

Nem cél (ebben a change-ben): felhőbe mentett / bejelentkezéshez kötött haladás; időzített ismétlés (spaced repetition ütemező); a Gyakorlás modul önértékelésének összekötése ezzel az állapottal; külön „ismételd át" szűrt nézet (később, a `unsure` adatra építve).

## Capabilities

### New Capabilities
- `learn-progress`: Elem-szintű, offline megértés-követés a Tanulás modulban — 3-állapotú jelölés, localStorage-perzisztencia, TOC-számláló és tétellista-összesítés.

### Modified Capabilities
<!-- A learn-module megjelenítése változatlan; a haladás-réteg additív. Nincs meglévő követelmény módosítása. -->

## Impact

- **Új kód**:
  - `src/lib/useProgress.ts` — haladás-állapot hook: olvasás/írás `localStorage`-ba, több-tabos `storage`-sync, tételenkénti aggregálás.
  - `src/features/learn/ProgressCheck.tsx` — a 3-állapotú jelölő gomb komponens.
  - Új CSS a jelölőhöz és a haladás-jelzőkhöz (`learn.css` bővítés vagy külön fájl).
- **Módosított kód**:
  - `src/features/learn/TopicSections.tsx` — a `DefinitionList`, `TheoremList`, `PitfallList` elemei mellé beépül a `ProgressCheck` (a meglévő `data-scroll-anchor` horgonyok és a hivatalos/egyszerű váltás érintetlenül maradnak).
  - `src/features/learn/TableOfContents.tsx` + `TopicDetail.tsx` — a `TocEntry` kiegészül a szekció megértett/összes arányával.
  - `src/features/learn/LearnList.tsx` — kártyánkénti összesített haladás-jelző.
- **Adat**: új `localStorage` kulcs `bsz2:progress`; formátum: `{ [topicId]: { [anchorId]: "known" | "unsure" } }`. Nincs séma-migráció, hiányzó kulcs = üres haladás.
- **Függőségek**: nincs új függőség; tiszta React + localStorage.
- **Kockázat**: minimális — additív réteg, a meglévő scroll-őrző horgonyokat nem érinti; localStorage hiányában (privát mód) graceful fallback (nincs mentés, de a UI működik).
