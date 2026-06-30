---
version: 2.0.0
name: BSZ2 Tanuló — Calm Academic
description: Nyugodt, magas-olvashatóságú tanulófelület BSZ2 vizsgafelkészüléshez. Semleges, hűvös-tintás alap, egyetlen indigo accent a gráf-szemantikából (kiemelt csúcs/él), meleg másodlagos accent kizárólag algoritmus-vizualizációhoz. Product register: a felület eltűnik a tanulás mögött.
register: product
strategy: restrained
colorSpace: oklch
colors:
  background: "oklch(0.985 0.004 255)"
  surface: "oklch(1 0 0)"
  surface-sunken: "oklch(0.965 0.006 255)"
  ink: "oklch(0.24 0.03 260)"
  ink-muted: "oklch(0.46 0.025 260)"
  border: "oklch(0.90 0.012 260)"
  border-strong: "oklch(0.82 0.02 260)"
  accent: "oklch(0.50 0.17 262)"
  accent-hover: "oklch(0.45 0.18 262)"
  accent-soft: "oklch(0.95 0.03 262)"
  accent-ink: "oklch(0.99 0.01 262)"
  graph-frontier: "oklch(0.66 0.17 55)"
  graph-finalized: "oklch(0.50 0.17 262)"
  success: "oklch(0.52 0.13 155)"
  warning: "oklch(0.68 0.15 65)"
  danger: "oklch(0.54 0.18 25)"
typography:
  ui-family: "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif"
  math-family: "KaTeX_Main, 'Computer Modern', serif"
  scaleRatio: 1.2
  h1:
    size: "2rem"
    weight: 700
    tracking: "-0.02em"
    lineHeight: "1.15"
  h2:
    size: "1.5rem"
    weight: 700
    tracking: "-0.015em"
    lineHeight: "1.2"
  h3:
    size: "1.25rem"
    weight: 650
    tracking: "-0.01em"
  body:
    size: "1rem"
    weight: 400
    lineHeight: "1.65"
    maxMeasure: "68ch"
  label:
    size: "0.6875rem"
    weight: 700
    tracking: "0.08em"
    transform: "uppercase"
  code:
    family: "'JetBrains Mono', ui-monospace, 'SF Mono', monospace"
    size: "0.875rem"
spacing:
  base: "8px"
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  xxl: "64px"
  section: "clamp(48px, 8vw, 96px)"
rounded:
  sm: "6px"
  md: "10px"
  lg: "16px"
  full: "999px"
elevation:
  card: "0 1px 2px oklch(0.24 0.03 260 / 0.04), 0 8px 24px oklch(0.24 0.03 260 / 0.06)"
  popover: "0 4px 12px oklch(0.24 0.03 260 / 0.08), 0 16px 40px oklch(0.24 0.03 260 / 0.10)"
  focus-ring: "0 0 0 3px oklch(0.50 0.17 262 / 0.35)"
zIndex:
  base: 0
  dropdown: 100
  sticky: 200
  modalBackdrop: 300
  modal: 400
  toast: 500
  tooltip: 600
motion:
  duration-fast: "150ms"
  duration-base: "220ms"
  easing: "cubic-bezier(0.22, 1, 0.36, 1)"
  pulse: "currentStep 1.6s ease-in-out infinite"
---

## Overview

A BSZ2 tanulófelület nyugodt, akadémiai eszköz: a cél, hogy hosszú, vizsga előtti tanulási üléseken **eltűnjön a tananyag mögött**. Semmi marketing-fogás, semmi öncélú látvány — a hierarchia, a kontraszt és a vizuális csend szolgálja a megértést. A vizuális energiát a **tananyag** adja (gráfok, képletek), nem a felület.

Ez a rendszer a korábbi „Lumina" sablon jó szerkezeti ötleteit megtartja (8px-rács, lágy diffúz mélység, bőséges szekció-térköz, strukturáló címkék, pulzáló élő-jelző), de elveti annak SaaS-landing palettáját (emerald/lime), túlméretezett display-tipográfiáját és marketinges komponenseit (hero-overlay, mobile-mockup).

## Colors

**Stratégia: Restrained** — semleges felületek + egyetlen accent. A háttér hűvös-tintás közel-fehér (`background`), nem meleg krém (az a 2026-os AI-default; tudatosan kerülve). A kártyák tiszta fehérrel (`surface`) rétegződnek a háttér fölé, finom mélységet adva.

- **Accent (indigo):** kizárólag aktív állapotokhoz — primary gomb, aktuális navigáció, kijelölt elem, fókusz —, illetve a gráfokban a **véglegesített csúcs/él** (`graph-finalized`). Az accent nem dekoráció.
- **Tartalomtípus-színkód (funkcionális):** a tanulónézet szekciói típus szerint színkódoltak, mert a definíció / tétel / bizonyítás / buktató funkcionálisan különböző — a szín itt jelentést hordoz, nem dekoráció (segíti a NN/g „layer-cake” szkennelést). Definíció = indigo (`--c-def`), tétel = ibolya (`--c-thm`), bizonyítás = teal (`--c-proof`), buktató = amber (`--c-warning`). Minden típus: telített címke-szín + halvány háttér-tint + teljes szegély (SOHA side-stripe). A jelölést szín ÉS pozíció/címke/marker együtt hordozza (színvakság-barát).
- **Graph-frontier (meleg borostyán):** *csak* algoritmus-vizualizációban — a határ/relaxálás alatti él/csúcs (pl. Dijkstra élrelaxálás, BFS frontier). A két accent együtt mondja el az algoritmus állapotát: „kész" (indigo) vs. „épp vizsgált" (borostyán).
- **Szöveg:** `ink` a törzs (magas kontraszt a közel-fehéren, jóval 4.5:1 felett); `ink-muted` másodlagos infóhoz — még mindig ≥4.5:1. Színes háttéren (accent gomb) sosem szürke szöveg, hanem `accent-ink`.
- Szemantikus állapotszínek (`success`/`warning`/`danger`) ritkán, jelzésre — nem felületkitöltésre.

## Typography

Egyetlen UI-család (**Inter**) viszi a teljes felületet — product UI-nak nem kell display/body párosítás. A matematika a **KaTeX saját** (Computer Modern jellegű) megjelenésével renderelődik; ez a kontraszt-tengely (humanista sans + tudományos serif képletek) erősíti a tananyagi kontextust, és vizuálisan elválasztja a „magyarázat" és a „formális állítás" rétegét.

- **Fix rem skála** (1.2 arány), nem fluid clamp — a felhasználó állandó DPI-n néz, és a sidebar/kártya kontextusban a fluid heading rosszabb. Kivétel: a szekció-térköz (`spacing.section`) fluid lehet.
- H1 plafon 2rem körül — ez eszköz, nem landing; nem kiabál.
- Törzsszöveg sorhossz ≤ 68ch a prózánál; definíció-/tétel-blokkok és táblázatok sűrűbben futhatnak.
- **Strukturáló címke** (`label`, kis kapitális, wide tracking): ritkán, valódi szerkezeti szerepben (pl. „DEFINÍCIÓ", „TÉTEL", „BIZONYÍTÁS-VÁZ" jelölő) — nem eyebrow minden szekció fölött.

## Spacing & Layout

8px-es alaprács (a Lumina jó öröksége). Belül tömör, a kognitív modulok között bőséges levegő (`spacing.section`), hogy a tétel szekciói (nyitás → definíciók → tételek → bizonyítás → buktatók) ránézésre elkülönüljenek.

- Tartalmi sáv max-szélesség ~ 72rem, fluid belső paddinggel; az olvasott próza ennél keskenyebb mérőszámra (measure) tördelve.
- **Flexbox 1D-re, Grid 2D-re.** Tétellistához egyszerű függőleges flow; breakpoint nélküli rácshoz `repeat(auto-fit, minmax(280px, 1fr))`.
- Reszponzivitás strukturális: a navigáció és a gráf-vezérlők breakpointon rendeződnek át, nem a tipográfia zsugorodik.

## Elevation & Depth

Mélység lágy, nagy-sugarú, **ink-tintás** árnyékokkal (sosem fekete, sosem éles drop-shadow) — ez a Lumina egyik jó elve, megtartva, de visszafogott intenzitással. Fehér kártya a hűvös-semleges háttéren adja az alap réteget; popover/modal erősebb, de még mindig diffúz árnyékkal emelkedik ki. A glassmorphism nem default — legfeljebb ritka, célzott esetben.

## Shapes

Visszafogott lekerekítés: `sm` vezérlőkhöz, `md` kártyákhoz, `lg` nagyobb paneleknél. Az extrém (2.5rem) lekerekítést elvetjük — itt a nyugalom és a komolyság a cél, nem a „barátságos app" hangulat. A gráf-csúcsok körök, az élek tiszta vonalak; a vizuális karaktert a gráf maga adja.

## Components

- **App-shell:** fix felső navigáció (Tanulás / Gyakorlás), aktív elem accenttel jelölve; konzisztens minden nézetben.
- **Tétel-kártya (lista):** sorszám + cím + állapot-badge (`kész` / `kidolgozás alatt`); hover finom emeléssel (translate-Y, nem scale).
- **Szekció-blokk:** strukturáló címke + tartalom; a definíció/tétel/bizonyítás vizuálisan elkülönülő, de nem egymásba ágyazott kártyák (nested card tilos).
- **Latex (math):** soron belüli és blokk render; a blokk-képlet külön sorban, kissé süllyesztett (`surface-sunken`) sávban.
- **GraphCanvas:** címkézett csúcsok, súlyozott/irányított élek; kiemelés színnel ÉS vastagsággal (nem csak színnel — színvakság-barát).
- **StepPlayer:** előre / vissza / reset vezérlők + lépésmagyarázat; az aktuális lépés csúcsa/éle finom **pulzálással** jelölve (Lumina-örökség, állapotjelző szerepben).
- **Flashcard (gyakorlás):** kérdés → felfedés → önértékelés („tudtam" / „nem tudtam"); kör végi összegzés.
- Minden interaktív elem teljes állapotkészlettel: default, hover, focus, active, disabled, selected, loading.

## Motion

150–220 ms, állapotjelző jelleggel — a felhasználó flow-ban van, nem koreográfiát néz. Ease-out exponenciális görbe (`easing`), nincs bounce/elastic. Nincs page-load orchestráció. Egyetlen folyamatos animáció engedélyezett: a StepPlayer **aktuális-lépés pulzálása**, mert az valódi állapotot közöl.

## Do's and Don'ts

- **Do:** az accentet csak aktív állapotra és gráf-„véglegesített" jelölésre használd.
- **Do:** a gráf-kiemelést színnel és vastagsággal/alakkal is jelöld (akadálymentesség).
- **Do:** fehér kártyát rétegezz a hűvös-semleges háttérre a mélységért (Lumina jó elve).
- **Don't:** emerald/lime vagy bármilyen „startup" paletta — ez anti-referencia.
- **Don't:** display-méretű (>2.5rem) headingek, hero-overlay, mobile-mockup, hover-scale.
- **Don't:** szürke törzsszöveg „elegancia" céljából; tartsd `ink`-en a kontrasztot.
- **Don't:** öncélú animáció vagy glassmorphism; a pulzálás kivétel, mert állapotot jelez.

## Accessibility

Törzsszöveg ≥ 4.5:1, nagy/kiemelt szöveg ≥ 3:1, placeholder is 4.5:1 — az `ink`/`ink-muted` a közel-fehér háttéren ezt teljesíti. Minden interaktív elemnek látható fókusz-állapota van (`elevation.focus-ring`). `prefers-reduced-motion` esetén a StepPlayer azonnali állapotváltással lép (pulzálás kikapcsol), a tartalom teljesen használható marad. Ikon-only gomboknak `aria-label`; a gráf-információ nem csak színnel hordozott.
