import type { Topic, GraphSpec, GraphStep } from "../types";

/* ════════════════════════════════════════════════════════════════════════
 * 4. tétel — Gráfok színezése, χ(G) és ω(G), mohó színezés, Δ(G), intervallum-
 * gráfok és páros gráfok.
 *
 * A vizualizációk a tétel két kulcsüzenetét teszik megfoghatóvá:
 *   1) a mohó színezés egyszerű, de a csúcssorrend dönt a felhasznált színekről;
 *   2) χ(G) ≥ ω(G) nem fordítható meg (C₅), de intervallumgráfra χ(G) = ω(G).
 * A `nodeColors` mező (1..6 paletta) ténylegesen festi a csúcsokat lépésenként.
 * ════════════════════════════════════════════════════════════════════════ */

/* ───────────── Interaktív 1: a mohó színezés lépésről lépésre ─────────────
 * „Csokornyakkendő” gráf (két háromszög egy közös csúccsal). ω = 3, χ = 3.
 * A mohó algoritmus az a,b,c,d,e sorrendben pontosan 3 színt használ.
 */
const bowtieNodes = [
  { id: "a", x: 12, y: 22 },
  { id: "b", x: 12, y: 78 },
  { id: "c", x: 50, y: 50 },
  { id: "d", x: 88, y: 22 },
  { id: "e", x: 88, y: 78 },
];
const bowtieEdges = [
  { from: "a", to: "b" },
  { from: "a", to: "c" },
  { from: "b", to: "c" },
  { from: "c", to: "d" },
  { from: "c", to: "e" },
  { from: "d", to: "e" },
];
const greedySteps: GraphStep[] = [
  {
    explanation:
      "A mohó színezés szabálya: vegyük a csúcsokat egy rögzített sorrendben (most a, b, c, d, e), és mindegyiknek adjuk a LEGKISEBB olyan színszámot (1, 2, 3, …), amelyet egyik már megszínezett szomszédja sem visel.",
    frontierNodes: ["a"],
  },
  {
    explanation:
      "a-nak még nincs színezett szomszédja, ezért megkapja az 1. színt (piros).",
    nodeColors: { a: 1 },
    frontierNodes: ["b"],
  },
  {
    explanation:
      "b szomszédos a-val (1. szín), de nem érhető el a 2. szín — b a 2. színt (zöld) kapja.",
    nodeColors: { a: 1, b: 2 },
    frontierNodes: ["c"],
  },
  {
    explanation:
      "c szomszédos a-val (1) és b-vel (2) is, ezért az 1 és 2 foglalt — c-nek új, 3. szín (kék) kell.",
    nodeColors: { a: 1, b: 2, c: 3 },
    frontierNodes: ["d"],
  },
  {
    explanation:
      "d egyetlen színezett szomszédja c (3. szín), így a legkisebb szabad szín az 1 (piros). Itt látszik a „spórolás”: nem nyitunk új színt, ha nem muszáj.",
    nodeColors: { a: 1, b: 2, c: 3, d: 1 },
    frontierNodes: ["e"],
  },
  {
    explanation:
      "e szomszédai c (3) és d (1), ezért a 2. szín (zöld) szabad. Kész: 3 színt használtunk. A gráfban az {a, b, c} háromszög klikk, ezért ω = 3, és mivel 3 színnel sikerült, χ = 3 = ω.",
    nodeColors: { a: 1, b: 2, c: 3, d: 1, e: 2 },
  },
];
const greedyGraph: GraphSpec = {
  id: "greedy-coloring",
  title: "Mohó színezés lépésről lépésre (csokornyakkendő-gráf)",
  caption:
    "A borostyán, lüktető csúcs az éppen színezett. A szabály: a legkisebb szín, amit egy szomszéd sem visel. Itt a sorrend szerencsés: a háromszög ($\\omega = 3$) miatt 3 szín muszáj, és pontosan 3-mal végzünk, tehát $\\chi(G) = \\omega(G) = 3$.",
  nodes: bowtieNodes,
  edges: bowtieEdges,
  steps: greedySteps,
};

/* ───────── Interaktív 2: ω = 2, de χ = 3 — az ötszög (C₅) ─────────
 * Páratlan kör: nincs benne háromszög (ω = 2), mégsem színezhető 2 színnel (χ = 3).
 * Ez mutatja, hogy χ ≥ ω NEM fordítható meg.
 */
const c5Nodes = [
  { id: "1", x: 50, y: 8 },
  { id: "2", x: 90, y: 38 },
  { id: "3", x: 74, y: 86 },
  { id: "4", x: 26, y: 86 },
  { id: "5", x: 10, y: 38 },
];
const c5Edges = [
  { from: "1", to: "2" },
  { from: "2", to: "3" },
  { from: "3", to: "4" },
  { from: "4", to: "5" },
  { from: "5", to: "1" },
];
const c5Steps: GraphStep[] = [
  {
    explanation:
      "Az ötszög (C₅) egy 5 hosszú, PÁRATLAN kör. A legnagyobb klikkje csak egyetlen él (két csúcs), mert nincs benne háromszög — vagyis ω(C₅) = 2.",
  },
  {
    explanation:
      "Próbáljunk meg beérni 2 színnel, körbejárva. 1 → piros (1. szín).",
    nodeColors: { "1": 1 },
    frontierNodes: ["2"],
  },
  {
    explanation:
      "2 szomszédos 1-gyel (piros), ezért 2 → zöld (2. szín).",
    nodeColors: { "1": 1, "2": 2 },
    frontierNodes: ["3"],
  },
  {
    explanation:
      "3 szomszédos 2-vel (zöld), ezért 3 → piros.",
    nodeColors: { "1": 1, "2": 2, "3": 1 },
    frontierNodes: ["4"],
  },
  {
    explanation:
      "4 szomszédos 3-mal (piros), ezért 4 → zöld.",
    nodeColors: { "1": 1, "2": 2, "3": 1, "4": 2 },
    frontierNodes: ["5"],
  },
  {
    explanation:
      "Csapda! Az 5 csúcs egyszerre szomszédos 4-gyel (zöld) ÉS 1-gyel (piros). Mindkét szín foglalt — 2 szín nem elég. A páratlan kör miatt a két szín nem „zár be” körbe.",
    nodeColors: { "1": 1, "2": 2, "3": 1, "4": 2 },
    frontierNodes: ["5"],
  },
  {
    explanation:
      "Kénytelenek vagyunk egy 3. színt nyitni: 5 → kék. 3 szín már elég. Tehát χ(C₅) = 3, miközben ω(C₅) = 2. A χ ≥ ω becslés NEM fordítható meg: itt χ > ω.",
    nodeColors: { "1": 1, "2": 2, "3": 1, "4": 2, "5": 3 },
  },
];
const c5Graph: GraphSpec = {
  id: "odd-cycle-c5",
  title: "$\\omega = 2$, de $\\chi = 3$: az ötszög ($C_5$)",
  caption:
    "Páratlan körben nincs háromszög, ezért $\\omega = 2$, de körbejárva a két szín „összeakad” az utolsó csúcsnál — kell egy harmadik. Így $\\chi(C_5) = 3 > 2 = \\omega(C_5)$. Általában minden páratlan körre $\\chi = 3$ és $\\omega = 2$.",
  nodes: c5Nodes,
  edges: c5Edges,
  steps: c5Steps,
};

/* ───────── Interaktív 3: intervallumgráf optimális mohó színezése ─────────
 * A jegyzet 6.16/6.17 példája: a=[0,1], b=[0,3], e=[0,5], f=[2,7], c=[4,7], d=[6,7].
 * Bal végpont szerinti sorrend (a,b,e,f,c,d) → a mohó pontosan χ = ω = 3 színt használ.
 * Az `intervals` mező megjeleníti a számegyenes-sávot is, ahol a metszés ⟺ él.
 */
const intervalNodes = [
  { id: "a", x: 12, y: 24 },
  { id: "b", x: 28, y: 64 },
  { id: "e", x: 44, y: 24 },
  { id: "f", x: 62, y: 64 },
  { id: "c", x: 80, y: 24 },
  { id: "d", x: 92, y: 66 },
];
const intervalEdges = [
  { from: "a", to: "b" },
  { from: "a", to: "e" },
  { from: "b", to: "e" },
  { from: "b", to: "f" },
  { from: "e", to: "f" },
  { from: "e", to: "c" },
  { from: "f", to: "c" },
  { from: "f", to: "d" },
  { from: "c", to: "d" },
];
const intervalDefs = [
  { node: "a", start: 0, end: 1 },
  { node: "b", start: 0, end: 3 },
  { node: "e", start: 0, end: 5 },
  { node: "f", start: 2, end: 7 },
  { node: "c", start: 4, end: 7 },
  { node: "d", start: 6, end: 7 },
];
const intervalSteps: GraphStep[] = [
  {
    explanation:
      "Minden csúcshoz egy intervallum tartozik (lásd a számegyenes-sávot). Két csúcs PONTOSAN AKKOR szomszédos, ha intervallumaik metszők. A trükk: rendezzük a csúcsokat a BAL végpontjuk szerint növekvően — a = b = e (mind 0-nál kezdődik), majd f (2), c (4), d (6) —, és így mohón színezzünk.",
  },
  {
    explanation:
      "a = [0,1] az első. Nincs korábbi szomszéd, így a → 1. szín (piros).",
    nodeColors: { a: 1 },
    frontierNodes: ["a"],
  },
  {
    explanation:
      "b = [0,3] metszi a-t (a 0 körül átfednek), ezért b → 2. szín (zöld).",
    nodeColors: { a: 1, b: 2 },
    frontierNodes: ["b"],
  },
  {
    explanation:
      "e = [0,5] metszi a-t (1) és b-t (2) is — mindketten tartalmazzák a 0-t. Ezért e → 3. szín (kék). Most már látszik egy 3-as klikk: a, b, e mind tartalmazzák a 0 pontot!",
    nodeColors: { a: 1, b: 2, e: 3 },
    frontierNodes: ["e"],
  },
  {
    explanation:
      "f = [2,7] metszi b-t (2) és e-t (3), de NEM metszi a-t (a véget ér 1-nél, f csak 2-nél kezdődik). Így az 1. szín szabad: f → piros.",
    nodeColors: { a: 1, b: 2, e: 3, f: 1 },
    frontierNodes: ["f"],
  },
  {
    explanation:
      "c = [4,7] metszi e-t (3) és f-et (1). A 2. szín szabad: c → zöld.",
    nodeColors: { a: 1, b: 2, e: 3, f: 1, c: 2 },
    frontierNodes: ["c"],
  },
  {
    explanation:
      "d = [6,7] metszi f-et (1) és c-t (2). A 3. szín szabad: d → kék. Kész: 3 szín. A 0 pontot tartalmazó {a, b, e} 3 csúcsú klikk bizonyítja, hogy 3-nál kevesebb lehetetlen. Tehát χ(G) = ω(G) = 3 — a bal végpont szerinti mohó színezés OPTIMÁLIS.",
    nodeColors: { a: 1, b: 2, e: 3, f: 1, c: 2, d: 3 },
  },
];
const intervalGraph: GraphSpec = {
  id: "interval-greedy",
  title: "Intervallumgráf optimális színezése (bal végpont szerinti mohó)",
  caption:
    "A számegyenes-sáv a reprezentáló intervallumokat mutatja; a fenti gráfban két csúcs akkor szomszédos, ha sávjaik metszők. A bal végpont szerinti mohó eljárás $\\chi(G) = \\omega(G) = 3$ színt használ. A $\\omega = 3$ alsó korlátot a 0 pontban átfedő $\\{a,b,e\\}$ klikk adja — pontosan a legtöbb egyszerre fedett pont.",
  nodes: intervalNodes,
  edges: intervalEdges,
  intervals: intervalDefs,
  steps: intervalSteps,
};

/* ───────── Interaktív 4: a mohó színezés sorrend-érzékeny (koszorúgráf) ─────────
 * S₃ koszorúgráf: A = {a1,a2,a3}, B = {b1,b2,b3}, aᵢ–bⱼ él, ha i ≠ j.
 * χ = 2 (páros!), de rossz sorrenddel a mohó 3 színt használ.
 */
const crownNodes = [
  { id: "a1", x: 18, y: 18 },
  { id: "a2", x: 18, y: 50 },
  { id: "a3", x: 18, y: 82 },
  { id: "b1", x: 82, y: 18 },
  { id: "b2", x: 82, y: 50 },
  { id: "b3", x: 82, y: 82 },
];
const crownEdges = [
  { from: "a1", to: "b2" },
  { from: "a1", to: "b3" },
  { from: "a2", to: "b1" },
  { from: "a2", to: "b3" },
  { from: "a3", to: "b1" },
  { from: "a3", to: "b2" },
];
const crownSteps: GraphStep[] = [
  {
    explanation:
      "Ez egy PÁROS gráf: az A = {a₁,a₂,a₃} és B = {b₁,b₂,b₃} osztályok között futnak az élek (aᵢ–bⱼ pontosan akkor, ha i ≠ j). Páros gráf 2 színnel színezhető, tehát χ = 2. Most nézzük, mit csinál a mohó az a₁,b₁,a₂,b₂,a₃,b₃ sorrenddel.",
  },
  {
    explanation: "a₁ → 1. szín (piros). Nincs korábbi szomszéd.",
    nodeColors: { a1: 1 },
    frontierNodes: ["a1"],
  },
  {
    explanation:
      "b₁ szomszédai a₂ és a₃ (nem a₁!), ezek még színezetlenek. Így a legkisebb szabad szín az 1: b₁ → piros.",
    nodeColors: { a1: 1, b1: 1 },
    frontierNodes: ["b1"],
  },
  {
    explanation:
      "a₂ szomszédos b₁-gyel (1) és b₃-mal (még nincs szín). Az 1 foglalt → a₂ → 2. szín (zöld).",
    nodeColors: { a1: 1, b1: 1, a2: 2 },
    frontierNodes: ["a2"],
  },
  {
    explanation:
      "b₂ szomszédos a₁-gyel (1) és a₃-mal (nincs szín). Az 1 foglalt → b₂ → zöld (2).",
    nodeColors: { a1: 1, b1: 1, a2: 2, b2: 2 },
    frontierNodes: ["b2"],
  },
  {
    explanation:
      "a₃ szomszédos b₁-gyel (1) és b₂-vel (2). Mindkettő foglalt → a₃ → 3. szín (kék)! A mohó harmadik színt nyit.",
    nodeColors: { a1: 1, b1: 1, a2: 2, b2: 2, a3: 3 },
    frontierNodes: ["a3"],
  },
  {
    explanation:
      "b₃ szomszédos a₁-gyel (1) és a₂-vel (2) → b₃ → kék (3). A mohó 3 színt használt egy 2-színezhető gráfon! Tanulság: a mohó eredménye SORRENDFÜGGŐ, nem feltétlen optimális.",
    nodeColors: { a1: 1, b1: 1, a2: 2, b2: 2, a3: 3, b3: 3 },
  },
  {
    explanation:
      "Az OPTIMÁLIS 2-színezés: az egész A osztály piros, az egész B osztály zöld. Minden él A és B közt fut, ezért két végpontja biztosan különböző színű. Így χ = 2 — feleannyi szín, mint amit a rossz sorrendű mohó adott.",
    nodeColors: { a1: 1, a2: 1, a3: 1, b1: 2, b2: 2, b3: 2 },
  },
];
const crownGraph: GraphSpec = {
  id: "greedy-order-crown",
  title: "A mohó színezés sorrendérzékeny (páros koszorúgráf)",
  caption:
    "Ugyanaz a páros gráf: a rossz sorrendű mohó 3 színt használ (utolsó előtti lépés), pedig az optimális 2-színezés az A osztályt egy színnel, a B osztályt másikkal festi (utolsó lépés). Ezért a mohó csak FELSŐ korlátot ad: $\\chi(G) \\le \\Delta(G) + 1$, és a jó sorrend megtalálása a nehéz rész.",
  nodes: crownNodes,
  edges: crownEdges,
  steps: crownSteps,
};

/* ───────── Statikus 5: páros gráf jellemzése — páros ⟺ nincs páratlan kör ─────────
 * Egy 6 hosszú kör (C₆, páros) tisztán 2-színezhető, szemben a fenti C₅-tel.
 */
const c6Graph: GraphSpec = {
  id: "even-cycle-bipartite",
  title: "Páros gráf: a 6-kör ($C_6$) két színnel ($\\chi = 2$)",
  caption:
    "Páros kör (páratlan kör NÉLKÜL): a két szín szépen váltakozik és körbeér. Az A osztály = {1, 3, 5} (piros), a B osztály = {2, 4, 6} (zöld). Hasonlítsd össze a fenti $C_5$-tel: ott a páratlan hossz miatt a két szín összeakadt. Pontosan ez Kőnig jellemzése: $G$ páros $\\Leftrightarrow$ nincs benne páratlan kör.",
  nodes: [
    { id: "1", x: 50, y: 8 },
    { id: "2", x: 86, y: 30 },
    { id: "3", x: 86, y: 70 },
    { id: "4", x: 50, y: 92 },
    { id: "5", x: 14, y: 70 },
    { id: "6", x: 14, y: 30 },
  ],
  edges: [
    { from: "1", to: "2" },
    { from: "2", to: "3" },
    { from: "3", to: "4" },
    { from: "4", to: "5" },
    { from: "5", to: "6" },
    { from: "6", to: "1" },
  ],
  steps: [
    {
      explanation:
        "A C₆ páros: a csúcsok két osztályba sorolhatók (páros és páratlan sorszámúak), és minden él két osztály között fut. Piros = {1,3,5}, zöld = {2,4,6}. A két szín körbeér, mert a kör hossza páros.",
      nodeColors: { "1": 1, "3": 1, "5": 1, "2": 2, "4": 2, "6": 2 },
    },
  ],
};

export const topic04: Topic = {
  id: "04",
  number: 4,
  title: "Gráfszínezés: $\\chi(G)$, $\\omega(G)$, intervallum- és páros gráfok",
  fullTitle:
    "Gráfok színezése, $\\chi(G)$ és $\\omega(G)$ fogalma. Reláció $\\chi(G)$ és $\\omega(G)$ között, $\\chi(G)$ lehetséges értékei olyan gráfokra, amikre $\\omega(G) = 2$. Mohó színezés. $\\chi(G)$ viszonya $\\Delta(G)$-hez. Intervallumgráfok, algoritmus ezek optimális színezésére. Páros gráf fogalma, kapcsolat a páratlan körökkel.",
  status: "ready",

  oralOpening: `A tétel a **csúcsszínezésről** szól: úgy festeni a csúcsokat, hogy **szomszédos csúcsok színe különbözzön**, a lehető **legkevesebb** színnel. A minimális színszám a [[kromatikus-szam|kromatikus szám]], $\\chi(G)$.

A felépítés gerince egyetlen mondat: **$\\chi(G) \\ge \\omega(G)$, de ez nem fordítható meg**. Először definiálom $\\chi$-t és a [[klikkszam|klikkszámot]] $\\omega$-t, kimondom a $\\chi \\ge \\omega$ alsó korlátot, majd megmutatom (Zykov), hogy $\\omega = 2$ mellett is lehet $\\chi$ tetszőlegesen nagy.

Utána jön a **[[moho-szinezes|mohó színezés]]**: egyszerű, gyors, felső korlátot ad ($\\chi \\le \\Delta(G) + 1$), de **sorrendfüggő**, ezért nem mindig optimális. Két „szerencsés” gráfosztályt mutatok, ahol mégis pontos: az **[[intervallumgraf|intervallumgráfokat]]** (bal végpont szerinti mohó → $\\chi = \\omega$) és a **[[paros-graf|páros gráfokat]]** ($\\chi \\le 2$, és páros $\\Leftrightarrow$ nincs páratlan kör).`,

  definitions: [
    {
      term: "Színezés és kromatikus szám, $\\chi(G)$",
      body: [
        { kind: "text", value: "A G gráf " },
        { kind: "math", value: "k" },
        { kind: "text", value: " színnel színezhető, ha minden csúcsa kiszínezhető " },
        { kind: "math", value: "k" },
        { kind: "text", value: " szín valamelyikével úgy, hogy bármely két szomszédos csúcs különböző színű. A kromatikus szám " },
        { kind: "math", value: "\\chi(G)" },
        { kind: "text", value: " a legkisebb ilyen " },
        { kind: "math", value: "k" },
        { kind: "text", value: ". (Színezésnél elég egyszerű gráfokkal foglalkozni: hurokél tiltott, párhuzamos élből egy is elég.)" },
      ],
      formula: "\\chi(G) = \\min\\{\\,k : G \\text{ kiszínezhető } k \\text{ színnel}\\,\\}",
    },
    {
      term: "Klikk és klikkszám, $\\omega(G)$",
      body: [
        { kind: "text", value: "Klikk: olyan csúcshalmaz, amelyben bármely két csúcs szomszédos (azaz teljes részgráfot, " },
        { kind: "math", value: "K_r" },
        { kind: "text", value: "-et feszít). A klikkszám " },
        { kind: "math", value: "\\omega(G)" },
        { kind: "text", value: " a legnagyobb klikk csúcsszáma." },
      ],
      formula: "\\omega(G) = \\max\\{\\,r : G \\text{ tartalmaz } K_r \\text{ klikket}\\,\\}",
    },
    {
      term: "Mohó színezés",
      body: [
        { kind: "text", value: "Rögzített " },
        { kind: "math", value: "v_1, v_2, \\dots, v_n" },
        { kind: "text", value: " csúcssorrendben haladva minden " },
        { kind: "math", value: "v_i" },
        { kind: "text", value: " a LEGKISEBB olyan színszámot kapja, amelyet egyik már színezett szomszédja sem visel. Gyors és mindig helyes színezést ad, de a felhasznált színek száma a sorrendtől függ." },
      ],
    },
    {
      term: "Maximális fokszám, $\\Delta(G)$",
      body: [
        { kind: "text", value: "G csúcsai közül a legnagyobb fokszám: " },
        { kind: "math", value: "\\Delta(G) = \\max_{v} d(v)" },
        { kind: "text", value: ". A mohó színezés felső korlátjánál szerepel: minden csúcsnak legföljebb " },
        { kind: "math", value: "\\Delta(G)" },
        { kind: "text", value: " szomszédja van." },
      ],
    },
    {
      term: "Intervallumgráf",
      body: [
        { kind: "text", value: "G intervallumgráf, ha csúcsaihoz hozzárendelhetők a számegyenesen " },
        { kind: "math", value: "I_1, \\dots, I_n" },
        { kind: "text", value: " korlátos, zárt intervallumok úgy, hogy két csúcs PONTOSAN AKKOR szomszédos, ha a megfelelő intervallumok metszők. Az " },
        { kind: "math", value: "\\{I_1,\\dots,I_n\\}" },
        { kind: "text", value: " rendszer reprezentálja G-t." },
      ],
      formula: "u \\sim v \\iff I_u \\cap I_v \\neq \\emptyset",
    },
    {
      term: "Páros gráf",
      body: [
        { kind: "text", value: "G páros, ha csúcshalmaza felbontható " },
        { kind: "math", value: "V(G) = A \\cup B" },
        { kind: "text", value: " (diszjunkt) alakban úgy, hogy minden él egy A-beli és egy B-beli csúcsot köt össze. Ekvivalensen: " },
        { kind: "math", value: "\\chi(G) \\le 2" },
        { kind: "text", value: " (az A osztály egy szín, a B osztály a másik)." },
      ],
      formula: "G \\text{ páros} \\iff \\chi(G) \\le 2",
    },
  ],

  theorems: [
    {
      name: "Alsó korlát: $\\chi(G) \\ge \\omega(G)$",
      statement: [
        { kind: "text", value: "Minden (hurokélmentes) G gráfra " },
        { kind: "math", value: "\\omega(G) \\le \\chi(G)" },
        { kind: "text", value: "." },
      ],
      formula: "\\omega(G) \\le \\chi(G)",
      intuition:
        "Egy ω méretű klikk minden csúcsa páronként szomszédos, ezért egy helyes színezésben mind különböző színt kap. Vagyis már a klikk kiszínezéséhez is ω szín kell — tehát az egész gráfhoz legalább ennyi. Ez a leggyakrabban használt alsó becslés χ-re: ha mutatsz egy k-klikket, χ ≥ k azonnal adódik.",
      proofSketch: [
        [
          { kind: "text", value: "Legyen K egy " },
          { kind: "math", value: "\\omega(G)" },
          { kind: "text", value: " méretű klikk. K bármely két csúcsa szomszédos, ezért minden helyes színezés K minden csúcsának különböző színt ad → legalább " },
          { kind: "math", value: "\\omega(G)" },
          { kind: "text", value: " szín kell, tehát " },
          { kind: "math", value: "\\chi(G) \\ge \\omega(G)" },
          { kind: "text", value: "." },
        ],
      ],
    },
    {
      name: "$\\chi$ értékei $\\omega = 2$ esetén (Zykov)",
      statement: [
        { kind: "text", value: "Minden " },
        { kind: "math", value: "k \\ge 2" },
        { kind: "text", value: " esetén létezik olyan " },
        { kind: "math", value: "G_k" },
        { kind: "text", value: " gráf, amelyre " },
        { kind: "math", value: "\\omega(G_k) = 2" },
        { kind: "text", value: " (háromszögmentes) és mégis " },
        { kind: "math", value: "\\chi(G_k) = k" },
        { kind: "text", value: ". Tehát a " },
        { kind: "math", value: "\\chi \\ge \\omega" },
        { kind: "text", value: " becslés NEM fordítható meg, sőt a különbség tetszőlegesen nagy lehet." },
      ],
      formula: "\\forall k \\ge 2\\;\\exists G_k:\\ \\omega(G_k) = 2,\\ \\chi(G_k) = k",
      intuition:
        "Az ω = 2 azt jelenti: nincs háromszög a gráfban. Mégis kierőszakolható tetszőlegesen nagy kromatikus szám — a színezés „globális” nehézsége nem látszik a lokális klikkekből. A legkisebb példa az ötszög: ω = 2, χ = 3.",
      proofSketch: [
        [
          { kind: "text", value: "Alap: " },
          { kind: "math", value: "G_2 = K_2" },
          { kind: "text", value: " (egy él), " },
          { kind: "math", value: "G_3 = C_5" },
          { kind: "text", value: " (ötszög): " },
          { kind: "math", value: "\\omega = 2,\\ \\chi = 3" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "text", value: "Indukciós lépés (Zykov, 1949): adott " },
          { kind: "math", value: "G_k" },
          { kind: "text", value: "-ból. Vegyük " },
          { kind: "math", value: "k" },
          { kind: "text", value: " diszjunkt példányát, " },
          { kind: "math", value: "V_1, \\dots, V_k" },
          { kind: "text", value: ", és minden " },
          { kind: "math", value: "(v_1, \\dots, v_k) \\in V_1 \\times \\dots \\times V_k" },
          { kind: "text", value: " csúcs-k-ashoz vegyünk fel egy új " },
          { kind: "math", value: "z" },
          { kind: "text", value: " csúcsot, amelyet összekötünk mind a " },
          { kind: "math", value: "k" },
          { kind: "text", value: " kiválasztott csúccsal. A kapott gráf " },
          { kind: "math", value: "G_{k+1}" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "math", value: "\\omega(G_{k+1}) = 2" },
          { kind: "text", value: ": a " },
          { kind: "math", value: "V_i" },
          { kind: "text", value: "-ken belül nincs háromszög (izomorfak " },
          { kind: "math", value: "G_k" },
          { kind: "text", value: "-val); egy új z csúcs szomszédai különböző " },
          { kind: "math", value: "V_i" },
          { kind: "text", value: "-kből valók, köztük nincs él, és z-k között sincs él → nincs háromszög." },
        ],
        [
          { kind: "math", value: "\\chi(G_{k+1}) = k+1" },
          { kind: "text", value: ": k+1 szín elég (a " },
          { kind: "math", value: "V_i" },
          { kind: "text", value: "-ket k színnel, a z csúcsokat egy új (k+1)-edikkel). k szín nem elég: ha volna k-színezés, minden " },
          { kind: "math", value: "V_i" },
          { kind: "text", value: "-ben mind a k szín előfordul (különben " },
          { kind: "math", value: "V_i" },
          { kind: "text", value: " k−1 színnel színeződne, ellentmondva " },
          { kind: "math", value: "\\chi(G_k)=k" },
          { kind: "text", value: "-nak). Válasszunk " },
          { kind: "math", value: "V_i" },
          { kind: "text", value: "-ből i-edik színű " },
          { kind: "math", value: "v_i" },
          { kind: "text", value: " csúcsot; a hozzájuk tartozó z csúcs valamelyik " },
          { kind: "math", value: "v_j" },
          { kind: "text", value: "-vel azonos színű és szomszédos → ellentmondás." },
        ],
      ],
    },
    {
      name: "Felső korlát: $\\chi(G) \\le \\Delta(G) + 1$",
      statement: [
        { kind: "text", value: "Minden (hurokélmentes) G gráfra " },
        { kind: "math", value: "\\chi(G) \\le \\Delta(G) + 1" },
        { kind: "text", value: ". A mohó színezés bármely sorrendben legföljebb " },
        { kind: "math", value: "\\Delta(G) + 1" },
        { kind: "text", value: " színt használ." },
      ],
      formula: "\\chi(G) \\le \\Delta(G) + 1",
      intuition:
        "Amikor a mohó algoritmus egy csúcsot színez, annak legföljebb Δ(G) szomszédja van, így legföljebb Δ(G) szín lehet „tiltott”. Az {1, …, Δ(G)+1} színek között tehát biztosan van szabad. A korlát gyenge: csillagra (egy középpont, sok levél) χ = 2, de Δ+1 = n.",
      proofSketch: [
        [
          { kind: "text", value: "A mohó eljárás " },
          { kind: "math", value: "v_i" },
          { kind: "text", value: " színezésekor a már színezett szomszédok tiltják színeiket; ezek száma legföljebb " },
          { kind: "math", value: "d(v_i) \\le \\Delta(G)" },
          { kind: "text", value: ". Az " },
          { kind: "math", value: "\\{1,\\dots,\\Delta(G)+1\\}" },
          { kind: "text", value: " halmazban így mindig marad szabad szín, tehát az eljárás " },
          { kind: "math", value: "\\le \\Delta(G)+1" },
          { kind: "text", value: " színnel végez, amiből " },
          { kind: "math", value: "\\chi(G) \\le \\Delta(G)+1" },
          { kind: "text", value: "." },
        ],
      ],
    },
    {
      name: "Intervallumgráf optimális színezése; $\\chi = \\omega$",
      statement: [
        { kind: "text", value: "Ha G intervallumgráf egy " },
        { kind: "math", value: "\\{I_1,\\dots,I_n\\}" },
        { kind: "text", value: " reprezentációval, és az intervallumokat a BAL végpontjuk szerint növekvő sorrendbe rendezve hajtjuk végre a mohó színezést, akkor az eljárás " },
        { kind: "math", value: "\\chi(G)" },
        { kind: "text", value: " színt használ. Következésképp minden intervallumgráfra " },
        { kind: "math", value: "\\chi(G) = \\omega(G)" },
        { kind: "text", value: "." },
      ],
      formula: "\\chi(G) = \\omega(G) \\quad (\\text{intervallumgráfra})",
      intuition:
        "A bal végpont szerinti sorrend a kulcs: ha egy intervallum a k-adik színt kapja, akkor a k−1 korábbi szín mindegyikét egy-egy vele metsző, korábban kezdődő intervallum „használta el” — és ezek mind tartalmazzák az aktuális intervallum bal végpontját, ezért páronként is metszők. Vagyis egy k méretű klikket találtunk: a használt színszám sosem nagyobb ω-nál.",
      proofSketch: [
        [
          { kind: "text", value: "Tegyük fel " },
          { kind: "math", value: "a_1 \\le a_2 \\le \\dots \\le a_n" },
          { kind: "text", value: " (bal végpontok). Legyen k a használt színek száma, és " },
          { kind: "math", value: "I_j" },
          { kind: "text", value: " az első intervallum, amely a k-adik színt kapta; bal végpontja " },
          { kind: "math", value: "t = a_j" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "text", value: "Mivel " },
          { kind: "math", value: "I_j" },
          { kind: "text", value: " nem kapta az 1, …, k−1 színeket, mindegyikhez van egy korábban színezett szomszédja: " },
          { kind: "math", value: "I_{i_1}, \\dots, I_{i_{k-1}}" },
          { kind: "text", value: ". Ezek korábban kezdődtek (" },
          { kind: "math", value: "a_{i_m} \\le t" },
          { kind: "text", value: ") és metszik " },
          { kind: "math", value: "I_j" },
          { kind: "text", value: "-t, ezért jobb végpontjuk " },
          { kind: "math", value: "\\ge t" },
          { kind: "text", value: " → mind tartalmazzák a t pontot." },
        ],
        [
          { kind: "text", value: "Így " },
          { kind: "math", value: "I_j" },
          { kind: "text", value: " és a k−1 darab " },
          { kind: "math", value: "I_{i_m}" },
          { kind: "text", value: " mind tartalmazza t-t, tehát páronként metszők → k csúcsú klikk. Ezért " },
          { kind: "math", value: "\\omega(G) \\ge k" },
          { kind: "text", value: ". A " },
          { kind: "math", value: "\\chi \\ge \\omega" },
          { kind: "text", value: " becsléssel együtt " },
          { kind: "math", value: "k \\le \\omega(G) \\le \\chi(G) \\le k" },
          { kind: "text", value: ", azaz " },
          { kind: "math", value: "\\chi(G) = \\omega(G) = k" },
          { kind: "text", value: "." },
        ],
      ],
    },
    {
      name: "Páros gráf jellemzése: páros ⟺ nincs páratlan kör",
      statement: [
        { kind: "text", value: "A G gráf akkor és csak akkor páros, ha nem tartalmaz páratlan hosszú kört." },
      ],
      formula: "G \\text{ páros} \\iff G \\text{-ben nincs páratlan kör}",
      intuition:
        "Egy páros gráfban körbejárva mindig A és B között lépkedünk, így csak páros sok lépésben térhetünk vissza — páratlan kör nem fér bele. Megfordítva: ha nincs páratlan kör, a BFS-távolság paritása szerint kétfelé osztva a csúcsokat helyes felbontást kapunk. Ez a páros gráfok „lakmuszpapírja”.",
      proofSketch: [
        [
          { kind: "text", value: "(⟹) Páros gráfban minden él A és B között fut, így egy zárt séta páros sok lépésből áll → nincs páratlan kör." },
        ],
        [
          { kind: "text", value: "(⟸) Tegyük fel, nincs páratlan kör. Komponensenként futtassunk BFS-t egy s csúcsból, és legyen " },
          { kind: "math", value: "A = \\{v : \\mathrm{táv}(v) \\text{ páros}\\}" },
          { kind: "text", value: ", " },
          { kind: "math", value: "B = \\{v : \\mathrm{táv}(v) \\text{ páratlan}\\}" },
          { kind: "text", value: ". Ha volna él azonos paritású csúcsok között, az egy páratlan kört zárna be → ellentmondás. Tehát (A, B) helyes páros felbontás." },
        ],
      ],
    },
  ],

  graphs: [greedyGraph, c5Graph, intervalGraph, crownGraph, c6Graph],

  pitfalls: [
    {
      text: [
        { kind: "math", value: "\\chi(G) \\ge \\omega(G)" },
        { kind: "text", value: " mindig igaz, de NEM fordítható meg. " },
        { kind: "math", value: "\\omega = 2" },
        { kind: "text", value: " (háromszögmentes) mellett is lehet " },
        { kind: "math", value: "\\chi" },
        { kind: "text", value: " tetszőlegesen nagy (Zykov). A legkisebb példa az ötszög: " },
        { kind: "math", value: "\\omega = 2,\\ \\chi = 3" },
        { kind: "text", value: "." },
      ],
    },
    {
      text: "A „mohó színezés” NEM optimális általában! Csak felső korlátot ad. Eredménye a csúcssorrendtől függ — rossz sorrenddel egy 2-színezhető páros gráfon is sok színt használhat (lásd a koszorúgráf-ábrát).",
    },
    {
      text: [
        { kind: "text", value: "Az intervallumgráf optimális színezéséhez NEM elég a gráf — kell egy REPREZENTÁLÓ intervallumrendszer is, és a mohót a BAL végpontok szerinti sorrendben kell futtatni. Más sorrenddel a " },
        { kind: "math", value: "\\chi = \\omega" },
        { kind: "text", value: " optimumot nem garantáljuk." },
      ],
    },
    {
      text: [
        { kind: "text", value: "A " },
        { kind: "math", value: "\\chi(G) \\le \\Delta(G) + 1" },
        { kind: "text", value: " korlát gyenge: csillaggráfra " },
        { kind: "math", value: "\\chi = 2" },
        { kind: "text", value: ", de " },
        { kind: "math", value: "\\Delta + 1 = n" },
        { kind: "text", value: ". Ne keverd: " },
        { kind: "math", value: "\\omega \\le \\chi \\le \\Delta + 1" },
        { kind: "text", value: " (ω alsó, Δ+1 felső korlát)." },
      ],
    },
    {
      text: [
        { kind: "text", value: "Páros gráf " },
        { kind: "math", value: "\\Leftrightarrow" },
        { kind: "text", value: " nincs PÁRATLAN kör (a páros kör megengedett!). Vigyázz: " },
        { kind: "math", value: "C_5" },
        { kind: "text", value: " NEM páros (χ = 3), " },
        { kind: "math", value: "C_6" },
        { kind: "text", value: " páros (χ = 2). Üres és erdő/fa gráf mindig páros." },
      ],
    },
    {
      text: "Klikk = csúcshalmaz, amelyben mindenki mindenkivel szomszédos (teljes részgráf). Ne keverd az összefüggő részgráffal vagy a feszített részgráffal általában.",
    },
  ],

  quiz: [
    {
      id: "04-q1",
      question:
        "Mit jelent, hogy egy gráf k színnel színezhető, és mi a kromatikus szám χ(G)?",
      answer:
        "k színnel színezhető, ha a csúcsok kiszínezhetők k szín valamelyikével úgy, hogy bármely két szomszédos csúcs különböző színű. χ(G) a legkisebb ilyen k — a minimálisan szükséges színek száma.",
    },
    {
      id: "04-q2",
      question: "Miért igaz minden gráfra, hogy χ(G) ≥ ω(G)?",
      answer:
        "Egy ω(G) méretű klikk csúcsai páronként szomszédosak, ezért egy helyes színezésben mind különböző színt kapnak. Már a klikk kiszínezéséhez is ω(G) szín kell, tehát az egész gráfhoz legalább ennyi: χ(G) ≥ ω(G).",
    },
    {
      id: "04-q3",
      question:
        "Megfordítható-e a χ ≥ ω becslés? Mondj példát ω = 2-vel, ahol χ nagyobb.",
      answer:
        "Nem fordítható meg. Az ötszög (C₅) háromszögmentes, így ω = 2, de páratlan kör lévén nem 2-színezhető, ezért χ = 3. Sőt (Zykov tétele): minden k ≥ 2-re van háromszögmentes gráf χ = k kromatikus számmal, tehát a különbség tetszőlegesen nagy lehet.",
    },
    {
      id: "04-q4",
      question: "Hogyan működik a mohó színezés, és milyen korlátot ad?",
      answer:
        "Rögzített csúcssorrendben minden csúcs a legkisebb olyan színszámot kapja, amelyet egy színezett szomszédja sem visel. Mivel egy csúcsnak legföljebb Δ(G) szomszédja van, legföljebb Δ(G)+1 színt használ, ezért χ(G) ≤ Δ(G)+1. De az eredmény sorrendfüggő, nem feltétlen optimális.",
    },
    {
      id: "04-q5",
      question:
        "Igaz-e, hogy a mohó színezés mindig az optimális (χ(G)) színszámot adja?",
      answer:
        "Nem. A mohó csak felső korlátot ad, és a csúcssorrendtől függ. Például a páros koszorúgráfon (χ = 2) rossz sorrenddel 3 színt is használhat. Mindig létezik OPTIMÁLIS sorrend, de azt megtalálni általában nehéz.",
    },
    {
      id: "04-q6",
      question: "Mi az intervallumgráf, és mikor szomszédos két csúcsa?",
      answer:
        "G intervallumgráf, ha csúcsaihoz a számegyenesen zárt intervallumok rendelhetők úgy, hogy két csúcs pontosan akkor szomszédos, ha intervallumaik metszők (van közös pontjuk). Az intervallumrendszer reprezentálja a gráfot.",
    },
    {
      id: "04-q7",
      question:
        "Hogyan színezünk optimálisan egy intervallumgráfot, és miért lesz χ = ω?",
      answer:
        "Az intervallumokat bal végpontjuk szerint növekvő sorrendbe rendezzük, és így futtatjuk a mohót. Ha egy intervallum a k-adik színt kapja, akkor van k−1 korábban kezdődő, vele metsző intervallum, amelyek mind tartalmazzák a bal végpontját → ezek a t pontban k csúcsú klikket alkotnak. Így a használt színszám ≤ ω, és a χ ≥ ω becsléssel χ = ω = k.",
    },
    {
      id: "04-q8",
      question: "Mi a páros gráf definíciója, és hogyan jellemezhető körökkel?",
      answer:
        "G páros, ha V(G) = A ∪ B felbontás létezik, amelyben minden él A és B között fut (ekvivalensen χ(G) ≤ 2). Jellemzés: G akkor és csak akkor páros, ha nem tartalmaz páratlan hosszú kört.",
    },
    {
      id: "04-q9",
      question: "Páros-e az ötszög (C₅) és a hatszög (C₆)? Miért?",
      answer:
        "C₅ nem páros: páratlan hosszú kör, χ(C₅) = 3. C₆ páros: páros hosszú kör, a két szín körbeér, χ(C₆) = 2. Általában a páros körök párosak, a páratlanok nem.",
    },
    {
      id: "04-q10",
      question: "Hogyan bizonyítjuk, hogy páratlan kör nélküli gráf páros?",
      answer:
        "Komponensenként BFS-t futtatunk egy s csúcsból, és a csúcsokat a távolságuk paritása szerint osztjuk A-ra (páros táv) és B-re (páratlan táv). Ha volna él azonos paritású csúcsok között, az páratlan kört zárna be — ellentmondás. Tehát (A, B) helyes páros felbontás.",
    },
  ],
};
