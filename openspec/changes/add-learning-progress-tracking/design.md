## Context

A Tanulás modul (`TopicDetail.tsx` + `TopicSections.tsx`) már ma **adat-vezérelten** renderel, és minden pipálható egység stabil DOM-horgonyt kap:

```
Szekció:     id="definiciok" | "tetelek" | "vizualizacio-0" | "buktatok"
Definíció:   data-scroll-anchor="def-0"  "def-1"  ...
Tétel:       data-scroll-anchor="thm-0"  "thm-1"  ...
Buktató:     data-scroll-anchor="pitfall-0" ...
```

Ezek a horgonyok ma a hivatalos/egyszerű nézetváltás scroll-pozíció-őrzését szolgálják, de **stabil, elem-szintű azonosítóként** újrahasznosíthatók a haladás-követéshez. Ez a kulcs: nem kell új azonosító-rendszer, a `def-i` / `thm-i` / `pitfall-i` már egyedi az adott tételen belül.

## Goals / Non-Goals

**Goals:**
- Elemenkénti megértés-jelölés (definíció, tétel, buktató), tételenként perzisztens.
- Súrlódásmentes: egyetlen kattintás, azonnali vizuális visszajelzés.
- Több szintű áttekintés: elem → szekció (TOC) → tétel (lista), egyetlen igazságforrásból származtatva.
- Offline, backend nélkül, privát módban is összeomlás nélkül.

**Non-Goals:**
- Spaced repetition ütemezés, emlékezet-görbe.
- A Gyakorlás modul önértékelésének összekötése (később).
- Külön „ismételd át" szűrt nézet (későbbi change, a `unsure` adatra építve).
- Felhő-szinkron, bejelentkezés.

## Decisions

### 1. 3-állapotú jelölés bináris helyett
Állapotok: `untouched` (nincs bejegyzés) → `known` → `unsure` → `untouched`. A metakognitív kutatás szerint a „bizonytalan" külön jelölése értékesebb, mint a puszta kész/nem-kész, mert vizsga előtt pont ezeket kell átnézni — és nem drágább a felhasználónak (ugyanaz az egy kattintás körbejár).

*Reprezentáció:* csak a `known` és `unsure` tárolódik; a `untouched` = hiányzó kulcs (kompakt tárolás, nincs „minden elem" felsorolás).

### 2. A `data-scroll-anchor` horgony az elem-azonosító
Nem vezetünk be új id-rendszert. A `ProgressCheck` a `def-i` / `thm-i` / `pitfall-i` értéket kapja kulcsként. Előny: nincs kettős karbantartás. Kikötés: a horgony-értékek **rendhez kötöttek** (index alapú), tehát a tétel-adatban az elemek átrendezése áthelyezné a jelölést — ez elfogadható, mert a tartalom kész tételeknél stabil, és a projektszabály amúgy is index-hű sorrendet ír elő (simpleMode).

### 3. Származtatott aggregáció, nem külön szekció-kapcsoló
A szekció-számláló (`3/7`) és a tétel-% **kizárólag** az elem-állapotokból számolódik. Nincs külön „egész szekció kész" kapcsoló → nincs két, egymással ellentmondható igazságforrás. Ez tudatos elvetése a felajánlott „szekció-szintű pipa" opciónak.

Számítási szabály (nevező): egy tétel „követhető egységei" = definíciók + tételek + buktatók száma. A gráf-vizualizációk **nem** számítanak bele (nincs értelme „érteni" egy animációt diszkrét egységként). A számláló nevezője szekciónként az adott szekció elemszáma.

Aggregált %-nál: `known` egész értékű (1.0), `unsure` fél értékű (0.5) súllyal számít — így a tétel-% finoman jelzi, hogy „majdnem kész, de van bizonytalan rész". A TOC szekció-számláló ezzel szemben **egészet** mutat: `known + unsure` darab a „megérintett", de a fő szám a `known` (`3/7` = 3 értem a 7-ből), a `unsure` külön kis jellel (pl. sárga pötty) jelezve.

### 4. localStorage adatmodell + hook
```ts
// kulcs: "bsz2:progress"
type Status = "known" | "unsure";
type ProgressState = Record<string /*topicId*/, Record<string /*anchorId*/, Status>>;
```
`useProgress(topicId)` hook adja:
- `get(anchorId): Status | undefined`
- `cycle(anchorId)`: untouched → known → unsure → untouched
- `reset()`: az adott tétel törlése
- `summary`: `{ knownCount, unsureCount, total }` az aktuális tételre
- `topicSummary(topicId, total)`: a lista-nézethez tetszőleges tételre

**Perzisztencia:** minden írás után `localStorage.setItem`. **Több-tab:** `window.addEventListener("storage", ...)` újraolvassa az állapotot. **Fallback:** try/catch minden localStorage-hozzáférésen; hiba esetén memóriában él az állapot (nincs mentés, de a UI működik).

### 5. Elhelyezés a DOM-ban — a horgonyt nem törjük
A `ProgressCheck` gomb a definíció `<dt class="def__term">` / tétel `<h3 class="thm__name">` mellé kerül (fej-sorba), **nem** a `data-scroll-anchor`-t hordozó elem struktúráját megbontva. Így a nézetváltás scroll-őrzés és a horgony-lekérdezések változatlanul működnek.

## Vizuális vázlat

```
DEFINÍCIÓ SOR
┌───────────────────────────────────────────────┐
│  [○]  Élsorozat, séta, út, kör                  │   ○ = untouched
│       Csúcsok és élek váltakozó sorozata ...    │
└───────────────────────────────────────────────┘
   [✓] = known (indigo)     [~] = unsure (sárga)

TOC (oldalsáv)
┌────────────────────────────┐
│  Ezen az oldalon           │
│  • Szóbeli nyitás          │
│  • Definíciók        4/7 · │   ← 4 known, · = van unsure
│  • Tételek           2/3   │
│  • Vizsgán figyelj   0/2   │
└────────────────────────────┘

TÉTELLISTA KÁRTYA
┌──────────────────────────────────────────────┐
│  1   Gráfelméleti alapfogalmak; Dijkstra  ◕68%│  ← gyűrű + %
└──────────────────────────────────────────────┘
```

## Risks / Trade-offs

- **Index-alapú horgony**: tartalom átrendezése áthelyezi a jelölést. Elfogadva (kész tételek stabilak). Mérséklés: dokumentálni a tétel-szerkesztési szabályban.
- **localStorage privát módban**: dobhat. Mérséklés: try/catch + memória-fallback.
- **Vizuális zaj**: a jelölő ne vonja el a figyelmet a tartalomtól. Mérséklés: alapból halvány, csak hoverre/aktív állapotban hangsúlyos; `prefers-reduced-motion` tisztelet.

## Migration Plan

Nincs migráció — additív feature, üres kezdőállapot. A kulcs első íráskor jön létre.

## Open Questions

- A tétel-% súlyozása (`unsure` = 0.5) jó arány-e, vagy egyszerűbb csak `known/total`-t mutatni? (Implementációkor finomítható, alapértelmezés: 0.5 súly.)
