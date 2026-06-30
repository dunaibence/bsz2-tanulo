## ADDED Requirements

### Requirement: Alkalmazás-scaffold
A rendszer egy React + Vite + TypeScript alkalmazásként SHALL induljon, amely fejlesztői szerverrel futtatható és statikus build-be fordítható.

#### Scenario: Fejlesztői szerver indítása
- **WHEN** a fejlesztő `npm install` után `npm run dev` parancsot futtat
- **THEN** a Vite dev szerver elindul, és az alkalmazás hibamentesen betölt a böngészőben

#### Scenario: Produkciós build
- **WHEN** a fejlesztő `npm run build` parancsot futtat
- **THEN** a TypeScript fordítás hiba nélkül lefut, és statikus, telepíthető kimenet keletkezik a `dist/` mappában

### Requirement: Útvonalkezelés a modulok között
A rendszer SHALL külön útvonalakon szolgálja ki a Tanulás és a Gyakorlás modult, és SHALL biztosítson kezdő (landing) nézetet.

#### Scenario: Navigáció a Tanulás modulra
- **WHEN** a felhasználó a navigációból a Tanulás menüpontot választja
- **THEN** az URL a Tanulás útvonalra vált, és a Tanulás nézet jelenik meg

#### Scenario: Navigáció a Gyakorlás modulra
- **WHEN** a felhasználó a navigációból a Gyakorlás menüpontot választja
- **THEN** az URL a Gyakorlás útvonalra vált, és a Gyakorlás nézet jelenik meg

#### Scenario: Ismeretlen útvonal
- **WHEN** a felhasználó nem létező útvonalat nyit meg
- **THEN** a rendszer érthető "nincs ilyen oldal" állapotot mutat, navigációs lehetőséggel vissza a kezdőlapra

### Requirement: Fő elrendezés és navigáció
A rendszer SHALL nyújtson egységes alkalmazás-shellt (fejléc/navigáció + tartalmi terület), amely minden nézetben konzisztens.

#### Scenario: Konzisztens shell minden nézetben
- **WHEN** a felhasználó bármelyik modulra navigál
- **THEN** ugyanaz a navigációs shell látható, és az aktuális modul aktív állapotban jelenik meg a navigációban

### Requirement: Design-tokenek és téma
A rendszer SHALL központi design-tokeneket (szín, tipográfia, térköz) használjon, amelyekre a komponensek hivatkoznak, biztosítva a vizuális konzisztenciát és a könnyű témamódosítást.

#### Scenario: Token-alapú stílus
- **WHEN** egy design-token (pl. accent szín) értéke megváltozik egy helyen
- **THEN** a változás minden olyan komponensben érvényesül, amely a tokenre hivatkozik, kódduplikáció nélkül

#### Scenario: Olvashatósági kontraszt
- **WHEN** szöveg jelenik meg a háttéren
- **THEN** a törzsszöveg legalább 4.5:1 kontrasztarányt teljesít a háttérhez képest
