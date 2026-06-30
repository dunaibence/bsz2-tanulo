## Context

A projekt eddig csak forrásanyagot (`docs/` PDF-ek) és OpenSpec-konfigurációt tartalmazott, kód nem volt. A cél egy hosszú távon bővíthető tanulóalkalmazás váza, amely 10 BSZ2-tételt fog kiszolgálni, de most csak az 1–2. tételt dolgozza ki mintaként. A további tételek külön proposal-okban érkeznek, ezért a **bővíthetőség és a moduláris adatszerkezet** a legfontosabb tervezési szempont: új tétel hozzáadása ne igényelje a modulok kódjának módosítását.

A tananyag erősen matematikai (LaTeX képletek) és gráfelméleti (vizualizáció kulcsfontosságú). A felület regiszter szerint **product** (eszköz, ami a tanulást szolgálja), nem marketing — a cél a tiszta, olvasható, konzisztens, "eltűnik a feladat mögött" felület.

## Goals / Non-Goals

**Goals:**
- React + Vite + TypeScript scaffold, ami `npm run dev` / `npm run build` alatt hibamentesen fut.
- Feature-alapú, moduláris mappastruktúra, amely 10 tételre és új modulokra (pl. későbbi vizsga-szimuláció) is skálázódik.
- Egyetlen, tipizált tétel-adatmodell és központi regiszter; egy tétel = egy adatfájl.
- Tanulás és Gyakorlás modul, közös adatforrásból (a szúrópróba-kérdések a tétel-adatból jönnek).
- Újrafelhasználható SVG gráf-komponensréteg statikus és léptethető ábrákhoz.
- Az 1. és 2. tétel teljes, pontos tartalma a `docs/` forrásokból.

**Non-Goals:**
- A 3–10. tétel tartalma (külön proposal-ok).
- Vizsga-szimulációs modul (random húzás, 45 perces időzítő).
- Backend, hitelesítés, felhőbe mentett haladás. (Haladás legfeljebb böngésző-lokálisan, később.)
- Külső gráf-rajzoló könyvtár bevezetése ebben a szakaszban.

## Decisions

### 1. Stack: React + Vite + TypeScript
React-et a felhasználó kérte; Vite a gyors dev/build és az egyszerű statikus deploy miatt (GitHub Pages-kompatibilis). TypeScript a tétel-adatmodell típusbiztonságáért — ez kulcs a skálázható tartalomnál.
*Alternatíva:* Next.js — elvetve, mert nincs szükség SSR-re/szerverre egy statikus tananyaghoz, és bonyolítaná a Pages deployt.

### 2. Feature-alapú mappastruktúra
```
src/
  app/                # alkalmazás-shell: App, router, layout, navigáció
  routes/             # útvonal-szintű nézetek (Home, Learn, Practice)
  features/
    learn/            # Tanulás modul komponensei + logikája
    practice/         # Gyakorlás modul komponensei + logikája
  content/
    topics/           # egy fájl / tétel (topic-01.ts, topic-02.ts ...)
    registry.ts       # tételregiszter (sorrend + id -> tétel)
    types.ts          # Topic, Definition, Theorem, Proof, QuizQuestion, GraphSpec ...
  components/
    graph/            # GraphCanvas (SVG), StepPlayer (léptetés), algoritmus-állapotok
    math/             # Latex / MathBlock (KaTeX wrapper)
    ui/               # gomb, kártya, badge, layout-primitívek
  styles/
    tokens.css        # design-tokenek (CSS custom properties)
    global.css
  lib/                # tiszta segédfüggvények (pl. dijkstra lépés-generátor)
```
*Indok:* a `content/` teljesen elválik a megjelenítéstől; új tétel = új fájl a `topics/`-ban + egy sor a `registry.ts`-ben. A modulok a regiszterből olvasnak, nem ismerik a konkrét tételeket.
*Alternatíva:* réteg-alapú (components/pages/utils) struktúra — elvetve, mert a feature-alapú jobban skálázódik, ahogy modulok és tételek nőnek.

### 3. Tétel-adatmodell mint diszkriminált, szekcionált struktúra
Egy `Topic` objektum mezői: `id`, `number`, `title`, `status` ('ready' | 'planned'), `oralOpening`, `definitions[]`, `theorems[]` (állítás + intuíció + opcionális bizonyítás-váz), `pitfalls[]`, `quiz[]` (kérdés + kulcspont/válasz), `graphs[]` (opcionális, `GraphSpec`). A képletszövegek LaTeX-forrásként tárolódnak, a megjelenítő réteg rendereli.
*Indok:* a szekciók pontosan a `kidolgozas_2.pdf` szerkezetét tükrözik (szóbeli nyitás → definíciók → tételek → bizonyítás → buktatók → szúrópróba), így a tartalom 1:1 átültethető és a Gyakorlás a `quiz` mezőt használja újra.

### 4. LaTeX: KaTeX
KaTeX a szinkron, gyors render és a kis méret miatt (MathJax-szal szemben). Vékony `Latex` komponens csomagolja, soron belüli és blokk módban.
*Alternatíva:* MathJax — elvetve (lassabb, nagyobb), bár szélesebb LaTeX-lefedettség; a tananyaghoz a KaTeX bőven elég.

### 5. Gráfok: saját SVG-komponens, nem külső lib
A `GraphCanvas` adat-vezérelt: csúcsok pozícióval és címkével, élek (irányított/irányítatlan, súlyozott), valamint kiemelés-állapotok. A léptethető algoritmusokhoz egy `StepPlayer` veszi a lépés-állapotok tömbjét (a `lib/` tiszta generátorfüggvényei állítják elő, pl. Dijkstra/BFS), és vezérli az előre/vissza/reset lépést, lépésmagyarázattal.
*Indok:* teljes vizuális kontroll, nincs nehéz függőség, az algoritmus-lépések tisztán tesztelhető adatok. A csúcspozíciókat a tétel adata adja meg (kézzel elrendezett, olvasható ábrák).
*Alternatíva:* d3 / cytoscape / vis-network — elvetve egyelőre (túl nagy, túl általános a 10 kézi ábrához); ha később sok dinamikus gráf kell, újragondolható a `GraphCanvas` mögött.

### 6. Tételenkénti vizuál-döntés (induló kör)
- **1. tétel:** léptethető **Dijkstra** (címkék, véglegesített `S`, élrelaxálás) — magas megértési haszon.
- **2. tétel:** léptethető **BFS** (szintek, BFS-fa kirajzolódása) + statikus "fa vs. nem-fa" példa.
A 3–10. tétel vizuáljai a saját proposal-jaikban dőlnek el (pl. Ford-Fulkerson javítóút, Kruskal).

### 7. Vizuális irány (product register)
- **Téma:** világos, akadémiai/olvasó felület, magas kontraszttal — hosszú tanulási ülésekhez. (A meglévő, kód nélküli emerald/lime "Lumina" DESIGN.md sablon nem köt; helyette egy nyugodtabb, olvashatóság-központú paletta.)
- **Tipográfia:** egy jól hangolt sans (system-ui / Inter) a UI-hoz fix rem-skálával; a matematika a KaTeX saját (Computer Modern) megjelenésével, ami a tananyagi kontextust erősíti.
- **Szín:** Restrained alap — semleges felületek + egyetlen accent az aktív állapotokhoz és a gráf-kiemelésekhez (a "kiemelt csúcs/él" szemantikából, nem generikus zöldből). Szemantikus state-szókincs (hover/focus/active/selected) és szemantikus z-index skála.
- **Motion:** 150–250 ms, állapotjelző jelleggel; a gráf-léptetésnél csökkentett-mozgás alternatíva (azonnali állapotváltás).
- Tokenek `styles/tokens.css`-ben CSS custom property-ként; minden komponens ezekre hivatkozik.

## Risks / Trade-offs

- **A tartalom pontossága (matematikai hűség)** → Az 1–2. tétel közvetlenül a `docs/` kidolgozásokból, ellenőrizve; a LaTeX renderelt képleteket vizuálisan verifikálni kell (böngésző-screenshot).
- **Saját gráf-réteg több kézi munka** → Cserébe teljes kontroll és tesztelhető lépés-adatok; az induló kör csak 2 algoritmus-vizuált igényel.
- **Kézi csúcspozíciók nem reszponzívak maguktól** → A `GraphCanvas` viewBox-alapú skálázása megoldja a méretezést; a layout kézi marad az olvashatóságért.
- **Tartalmi skálázódás (10+ tétel) kézi adatbevitel** → A moduláris `topics/` + regiszter pont ezt teszi olcsóvá; a `status: 'planned'` placeholder engedi a fokozatos feltöltést törés nélkül.
- **KaTeX LaTeX-lefedettség korlátai** → A tananyag jelölései (halmazok, indexek, görög betűk, szumma) a KaTeX magjába esnek; ha valami hiányzik, lokálisan átfogalmazható.

## Migration Plan

Új projekt, nincs migráció. Bevezetés: scaffold commit → adatmodell + regiszter → shell/router → KaTeX + gráf-komponensek → 1–2. tétel tartalom → manuális vizuális ellenőrzés (dev szerver + screenshot). Visszaállítás: a kód a repo gyökerében elkülönül a `docs/`-tól és `openspec/`-tól, így a change egyszerűen visszavonható.

## Open Questions

- Haladásmentés (önteszt-eredmények) kell-e már most böngésző-lokálisan (localStorage), vagy elég állapotban tartani a kör idejére? (Induláskor: csak munkamenet-állapot; localStorage későbbi bővítés.)
- A deploy célja GitHub Pages-e? Ha igen, a Vite `base` útvonalat ennek megfelelően kell állítani — ez a build-konfigot érinti, de nem az architektúrát.
