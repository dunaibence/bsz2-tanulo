# Product

## Register

product

## Users

BME-s (és hasonló) hallgatók, akik a **BSZ2 — Bevezetés a számításelméletbe II.** szóbeli vizsgára készülnek. Kontextus: fókuszált, gyakran hosszú tanulási ülések képernyő előtt, vizsga előtti hetekben. A felhasználó váltakozva van kétféle üzemmódban:

- **Megértés / felmondás-tanulás:** pontos definíciók, tételek, bizonyítás-vázak elsajátítása, vizuális intuíció (főleg gráfelmélet).
- **Aktív gyakorlás:** önteszt szúrópróba-kérdésekkel, a gyenge pontok ismétlése — a szóbeli felmondásra hangolva.

A cél: a hallgató **egyetlen oldalról teljes vizsgafelkészülést** tudjon megvalósítani, jegyzetek és szétszórt PDF-ek nélkül.

## Product Purpose

Egységes, interaktív tanulóeszköz a BSZ2 10 vizsgatételéhez: érthető leírás LaTeX-képletekkel, gráfelméleti **interaktív/vizuális** példákkal (Dijkstra, BFS léptethetően), valamint egy **gyakorló modul** a szóbeli vizsgára (szúrópróba-kérdések, önteszt, ismétlés). Siker = a hallgató jegyzet nélkül, magabiztosan fel tudja mondani a tételeket és megvédi kérdések alatt. Hosszú távon bővíthető: a tartalom moduláris, tételenként külön töltődik fel.

## Brand Personality

Nyugodt, akadémiai, megbízható, fókuszált — egy eszköz, ami **eltűnik a tanulás mögött**. Három szó: *tiszta, precíz, koncentrált*. Érzelmi cél: a vizsgastressz csökkentése azzal, hogy a tananyag átlátható és kézben tartható. Hangnem magyar, tárgyszerű, tanári — nem marketinges, nem játékos.

## Anti-references

- Generikus SaaS-landing hangulat: emerald/lime „startup" paletta, hero-metrikák, marketing-szövegek. (A meglévő, kód nélküli „Lumina" DESIGN.md sablon ebbe a csapdába esik — a tényleges felület ettől eltér.)
- Dekoratív, figyelemelterelő animáció és üveg-effektek (glassmorphism) öncélúan.
- Zsúfolt, alacsony kontrasztú „elegáns" szürke szöveg — hosszú olvasásnál olvashatatlan.
- Homályos, kivágott PDF-ábrák gráfok helyett; a vizuáloknak élesnek és interaktívnak kell lenniük.

## Design Principles

- **A megértést szolgáld, ne a látványt.** Minden vizuál (gráf, képlet, kiemelés) egy konkrét tanulási célt teljesít, különben elhagyjuk.
- **Egy forrás, több felhasználás.** A tétel-adat (definíció, tétel, szúrópróba-kérdés) egy helyen él; a Tanulás és a Gyakorlás ugyanabból olvas.
- **Bővíthetőség kódmódosítás nélkül.** Új tétel = új adatfájl + regiszter-sor; a modulok nem ismerik a konkrét tételeket.
- **Olvashatóság mindenek előtt.** Magas kontraszt, tiszta tipográfiai hierarchia, korlátozott sorhossz a prózánál — vizsga előtti órákra méretezve.
- **Konzisztencia a meglepetés helyett.** Ugyanaz a komponens-szókincs minden nézetben; a meglepetést a tananyag adja, nem a UI.

## Accessibility & Inclusion

- Törzsszöveg ≥ 4.5:1 kontraszt, nagy/kiemelt szöveg ≥ 3:1; placeholder is teljesíti a 4.5:1-et.
- `prefers-reduced-motion` tiszteletben tartása: a gráf-léptetés ilyenkor azonnali állapotváltással működik, animáció nélkül, a tartalom teljes használhatósága mellett.
- Billentyűzettel bejárható navigáció és gyakorló folyamat; ikon-only gomboknak `aria-label`.
- A matematikai tartalom KaTeX-szel renderelve, olvasható méretben; a gráfok címkézett csúcsokkal, nem csak színkódolással hordozzák az információt.
