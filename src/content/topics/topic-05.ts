import type { Topic, GraphSpec, GraphStep } from "../types";

/* ───────────────── Interaktív példa 1: maximális ≠ bővíthetetlen ─────────────
 * P4 út: a–b–c–d. Szemlélteti a leggyakoribb félreértést: a középső él egyedül
 * "bővíthetetlen" párosítás (nem lehet hozzávenni élt), de NEM maximum méretű.
 * A maximum párosítás a két szélső él: {a–b, c–d}, ν = 2.
 */
const pathNodes = [
  { id: "a", x: 12, y: 50 },
  { id: "b", x: 38, y: 50 },
  { id: "c", x: 62, y: 50 },
  { id: "d", x: 88, y: 50 },
];
const pathEdges = [
  { from: "a", to: "b" },
  { from: "b", to: "c" },
  { from: "c", to: "d" },
];

const matchingSteps: GraphStep[] = [
  {
    explanation:
      "Adott a P4 út: a–b–c–d. Párosítást keresünk: olyan éleket, amelyeknek páronként nincs közös csúcsuk. Mekkora a legnagyobb?",
  },
  {
    explanation:
      "Csábító első lépés: vegyük be a középső b–c élt. (Borostyán = épp vizsgált él.)",
    frontierEdges: [{ from: "b", to: "c" }],
  },
  {
    explanation:
      "b–c bekerült a párosításba (vastag indigo). Most a és d is szabad maradt, de nincs köztük olyan él, amely ne osztana csúcsot b-vel vagy c-vel. Tehát NEM tudunk több élt hozzávenni.",
    finalizedEdges: [{ from: "b", to: "c" }],
    finalizedNodes: ["b", "c"],
  },
  {
    explanation:
      "Ez a párosítás bővíthetetlen (maximális a tartalmazásra nézve), de a mérete csak 1! Ez a klasszikus csapda: a „maximális párosítás” a vizsgán MAXIMUM méretűt jelent, nem pedig csak bővíthetetlent. Kezdjük újra.",
    frontierNodes: ["b", "c"],
  },
  {
    explanation:
      "Jobb választás: a két szélső él. Először a–b. (Borostyán = épp vizsgált.)",
    frontierEdges: [{ from: "a", to: "b" }],
  },
  {
    explanation:
      "a–b bekerült. Most c és d még szabad, és a c–d él egyiküket sem osztja meg a már bevett éllel.",
    finalizedEdges: [{ from: "a", to: "b" }],
    finalizedNodes: ["a", "b"],
    frontierEdges: [{ from: "c", to: "d" }],
  },
  {
    explanation:
      "Kész: M = {a–b, c–d}, két független él, minden csúcs fedett. Ez teljes párosítás, és egyben maximum: ν(P4) = 2.",
    finalizedEdges: [
      { from: "a", to: "b" },
      { from: "c", to: "d" },
    ],
    finalizedNodes: ["a", "b", "c", "d"],
  },
];

const matchingGraph: GraphSpec = {
  id: "matching-maximal-vs-maximum",
  title: "Maximális párosítás = MAXIMUM méretű (nem csak bővíthetetlen)",
  caption:
    "A vastag indigo élek alkotják a párosítást, a borostyán az épp vizsgált él. Először egy bővíthetetlen, de csak 1 méretű párosítást kapunk, majd a helyes, 2 méretű maximumot. Tanulság: $\\nu(G)$ a maximum méretű párosítás mérete.",
  nodes: pathNodes,
  edges: pathEdges,
  steps: matchingSteps,
};

/* ───────────── Statikus referencia: a négy mérőszám egy C6 körön ─────────────
 * 6-kör (1–2–3–4–5–6–1). Minden mérőszám tisztán látszik, és Gallai mindkét
 * azonossága ellenőrizhető: α + τ = 6 és ν + ϱ = 6.
 */
const galaiGraph: GraphSpec = {
  id: "four-numbers-c6",
  title: "A négy mérőszám és Gallai tétele egy $C_6$ körön",
  caption:
    "Maximum párosítás (vastag indigo): {1–2, 3–4, 5–6}, ezért $\\nu = 3$. Maximum független ponthalmaz (borostyán csúcsok): {1, 3, 5}, ezért $\\alpha = 3$; komplementere {2,4,6} minimális lefogó ponthalmaz, $\\tau = 3$. Lefogó élhalmaz: ugyanez a 3 él fed minden csúcsot, $\\varrho = 3$. Ellenőrzés ($n=6$): $\\alpha + \\tau = 3+3 = 6$ és $\\nu + \\varrho = 3+3 = 6$ — pontosan Gallai két azonossága.",
  nodes: [
    { id: "1", x: 50, y: 10 },
    { id: "2", x: 85, y: 30 },
    { id: "3", x: 85, y: 70 },
    { id: "4", x: 50, y: 90 },
    { id: "5", x: 15, y: 70 },
    { id: "6", x: 15, y: 30 },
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
        "Maximum párosítás (indigó élek): {1–2, 3–4, 5–6} → ν = 3. Maximum független ponthalmaz (borostyán csúcsok): {1, 3, 5} → α = 3. A maradék {2,4,6} minimális lefogó ponthalmaz → τ = 3, és ugyanez a 3 él lefog minden csúcsot → ϱ = 3. Ellenőrzés (n=6): α+τ = 6 és ν+ϱ = 6.",
      finalizedEdges: [
        { from: "1", to: "2" },
        { from: "3", to: "4" },
        { from: "5", to: "6" },
      ],
      frontierNodes: ["1", "3", "5"],
    },
  ],
};

/* ──────────── Statikus ellenpélda: ν < τ (a ν ≤ τ nem mindig egyenlőség) ─────
 * Háromszög (C3): ν = 1, τ = 2.
 */
const triangleGraph: GraphSpec = {
  id: "triangle-nu-vs-tau",
  title: "$\\nu < \\tau$ lehetséges: a háromszög",
  caption:
    "Háromszögben legföljebb egy független él fér el, ezért $\\nu = 1$ (egy él kiemelve indigóval). De egyetlen csúcs nem fedi mind a három élt; két csúcs kell, pl. {a, b} (borostyán), ezért $\\tau = 2$. Tehát $\\nu = 1 < 2 = \\tau$: a $\\nu \\le \\tau$ egyenlőtlenség itt szigorú.",
  nodes: [
    { id: "a", x: 50, y: 14 },
    { id: "b", x: 20, y: 78 },
    { id: "c", x: 80, y: 78 },
  ],
  edges: [
    { from: "a", to: "b" },
    { from: "b", to: "c" },
    { from: "c", to: "a" },
  ],
  steps: [
    {
      explanation:
        "ν = 1: legföljebb egy független él fér el (pl. a–b, indigó). τ = 2: a harmadik él lefogásához még egy csúcs kell, ezért {a, b} (borostyán) lefogó ponthalmaz. Így ν = 1 < 2 = τ.",
      finalizedEdges: [{ from: "a", to: "b" }],
      frontierNodes: ["a", "b"],
    },
  ],
};

export const topic05: Topic = {
  id: "05",
  number: 5,
  title: "Párosítási alapfogalmak: ν, ϱ, α, τ, Gallai tétele",
  fullTitle:
    "Párosítás fogalma. Független élhalmaz, lefogó élhalmaz, független ponthalmaz, lefogó ponthalmaz, illetve $\\nu(G)$, $\\varrho(G)$, $\\alpha(G)$ és $\\tau(G)$ fogalmai, ezek egymással való kapcsolatai. Gallai tétele.",
  status: "ready",

  oralOpening: `A tétel négy optimalizálási mérőszámról szól, amelyek **élekre** és **csúcsokra** is megfogalmazódnak. A kulcs a tiszta szétválasztás:

- **élek:** [[parositas|párosítás]] = független élhalmaz ($\\nu$), illetve [[ellefogas|lefogó élhalmaz]] ($\\varrho$);
- **csúcsok:** [[fuggetlen-ponthalmaz|független ponthalmaz]] ($\\alpha$), illetve [[lefogo-ponthalmaz|lefogó ponthalmaz]] ($\\tau$).

Először a **négy definíciót** mondom ki példával, utána a köztük lévő **egyenlőtlenségeket** ($\\nu \\le \\tau$, $\\alpha \\le \\varrho$), végül **[[gallai|Gallai tétele]]** zárja a felépítést, amely két komplementer **egyenlőséget** ad: $\\alpha + \\tau = n$ és (izolált pont nélkül) $\\nu + \\varrho = n$.`,

  definitions: [
    {
      term: "Párosítás, $\\nu(G)$",
      body: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "M \\subseteq E(G)" },
        { kind: "text", value: " élhalmaz párosítás (független élhalmaz), ha élei páronként nem osztanak meg csúcsot. " },
        { kind: "math", value: "\\nu(G)" },
        { kind: "text", value: " a maximum méretű párosítás mérete. M teljes párosítás, ha minden csúcsra illeszkedik M-beli él." },
      ],
      formula: "\\nu(G) = \\max\\{\\,|M| : M \\subseteq E(G) \\text{ párosítás}\\,\\}",
    },
    {
      term: "Lefogó élhalmaz, $\\varrho(G)$",
      body: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "F \\subseteq E(G)" },
        { kind: "text", value: " lefogó élhalmaz, ha G minden csúcsa illeszkedik F valamely élére. " },
        { kind: "math", value: "\\varrho(G)" },
        { kind: "text", value: " a minimum méretű lefogó élhalmaz mérete. Csak izolált pontot NEM tartalmazó gráfban értelmes (izolált csúcsot él nem foghat le)." },
      ],
      formula: "\\varrho(G) = \\min\\{\\,|F| : F \\subseteq E(G) \\text{ minden csúcsot lefog}\\,\\}",
    },
    {
      term: "Független ponthalmaz, $\\alpha(G)$",
      body: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "S \\subseteq V(G)" },
        { kind: "text", value: " független ponthalmaz, ha semelyik két csúcsa nem szomszédos (nincs S-en belül él). " },
        { kind: "math", value: "\\alpha(G)" },
        { kind: "text", value: " a maximum méretű független ponthalmaz mérete." },
      ],
      formula: "\\alpha(G) = \\max\\{\\,|S| : S \\subseteq V(G) \\text{ független}\\,\\}",
    },
    {
      term: "Lefogó ponthalmaz, $\\tau(G)$",
      body: [
        { kind: "text", value: "A " },
        { kind: "math", value: "T \\subseteq V(G)" },
        { kind: "text", value: " lefogó ponthalmaz (lefedő csúcshalmaz), ha G minden élének legalább az egyik végpontja T-ben van. " },
        { kind: "math", value: "\\tau(G)" },
        { kind: "text", value: " a minimum méretű lefogó ponthalmaz mérete." },
      ],
      formula: "\\tau(G) = \\min\\{\\,|T| : T \\subseteq V(G) \\text{ minden élt lefog}\\,\\}",
    },
  ],

  theorems: [
    {
      name: "Komplementer-állítás: T lefogó ⟺ V∖T független",
      statement: [
        { kind: "text", value: "Egy " },
        { kind: "math", value: "T \\subseteq V(G)" },
        { kind: "text", value: " halmaz pontosan akkor lefogó ponthalmaz, ha a komplementere " },
        { kind: "math", value: "V(G)\\setminus T" },
        { kind: "text", value: " független ponthalmaz." },
      ],
      intuition:
        "Ez a tétel motorja: a „lefogás csúcsokkal” és a „függetlenség” ugyanannak az éremnek a két oldala. Innen egyetlen lépésben adódik Gallai első azonossága.",
      proofSketch: [
        [
          { kind: "text", value: "Ha T lefogó: minden élnek van végpontja T-ben, ezért " },
          { kind: "math", value: "V\\setminus T" },
          { kind: "text", value: " két csúcsa között nem futhat él (különben az az él lefedetlen lenne) — vagyis független." },
        ],
        [
          { kind: "text", value: "Megfordítva, ha " },
          { kind: "math", value: "V\\setminus T" },
          { kind: "text", value: " független: bármely él legalább egyik végpontja T-ben van (különben mindkét vége a független halmazban lenne, ami élt jelentene ott) — vagyis T lefogó." },
        ],
      ],
    },
    {
      name: "Alapegyenlőtlenségek: $\\nu \\le \\tau$ és $\\alpha \\le \\varrho$",
      statement: [
        { kind: "text", value: "Minden G gráfra " },
        { kind: "math", value: "\\nu(G) \\le \\tau(G)" },
        { kind: "text", value: "; izolált pontot nem tartalmazó gráfra " },
        { kind: "math", value: "\\alpha(G) \\le \\varrho(G)" },
        { kind: "text", value: ". Az egyenlőség NEM mindig áll fenn." },
      ],
      formula: "\\nu(G) \\le \\tau(G), \\qquad \\alpha(G) \\le \\varrho(G)",
      intuition:
        "Egy párosítás élei diszjunkt végpontúak, ezért mindegyik él lefogásához külön csúcs kell — így a lefogó csúcshalmaz legalább akkora, mint a párosítás. Hasonlóan: egy él nem foghat le két független csúcsot, ezért egy független ponthalmazhoz legalább annyi él kell a lefogásukhoz.",
      proofSketch: [
        [
          { kind: "text", value: "$\\nu \\le \\tau$: legyen M maximum párosítás. M minden élének egyik végpontját egy lefogó T-nek tartalmaznia kell, és M élei csúcsidegenek, ezért e végpontok különbözők → " },
          { kind: "math", value: "|T| \\ge |M| = \\nu(G)" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "text", value: "$\\alpha \\le \\varrho$: legyen S maximum független ponthalmaz, F lefogó élhalmaz. S minden csúcsát F valamely éle fedi; egy él legföljebb egy S-beli csúcsot fedhet (két S-beli csúcs nem szomszédos), ezért " },
          { kind: "math", value: "|F| \\ge |S| = \\alpha(G)" },
          { kind: "text", value: "." },
        ],
        "Hogy az egyenlőség elmaradhat: a háromszögben ν = 1 < 2 = τ (lásd a lenti ábrát).",
      ],
    },
    {
      name: "Gallai tétele",
      statement: [
        { kind: "text", value: "Legyen G " },
        { kind: "math", value: "n" },
        { kind: "text", value: " csúcsú gráf. Ekkor " },
        { kind: "math", value: "\\alpha(G) + \\tau(G) = n" },
        { kind: "text", value: ". Ha ráadásul G-nek nincs izolált pontja, akkor " },
        { kind: "math", value: "\\nu(G) + \\varrho(G) = n" },
        { kind: "text", value: " is teljesül." },
      ],
      formula: "\\alpha(G) + \\tau(G) = n, \\qquad \\nu(G) + \\varrho(G) = n \\;\\;(\\text{izolált pont nélkül})",
      intuition:
        "Két komplementer „egyenleg”: a csúcsoknál a független és a lefogó szerep pontosan kiegészíti egymást n-re; az éleknél a maximum párosítás és a minimum éllefedés összege is n. A két azonosság együtt azt is megadja, hogy ha az egyik mennyiséget kiszámoltuk, a párja azonnal adódik.",
      proofSketch: [
        [
          { kind: "text", value: "$\\alpha + \\tau = n$: a komplementer-állítás szerint T pontosan akkor minimális lefogó ponthalmaz, ha " },
          { kind: "math", value: "V\\setminus T" },
          { kind: "text", value: " maximális független ponthalmaz. Egy halmaz minimalizálása ekvivalens a komplementere maximalizálásával, ezért " },
          { kind: "math", value: "\\tau = n - \\alpha" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "text", value: "$\\nu + \\varrho = n$ (⟸ irány): legyen M maximum párosítás, " },
          { kind: "math", value: "|M| = \\nu" },
          { kind: "text", value: ". Az M által nem fedett csúcsokhoz (ezek izolált pont híján léteznek) vegyünk fel fejenként egy-egy ráilleszkedő élt. Így egy lefogó élhalmazt kapunk " },
          { kind: "math", value: "\\nu + (n - 2\\nu) = n - \\nu" },
          { kind: "text", value: " éllel, tehát " },
          { kind: "math", value: "\\varrho \\le n - \\nu" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "text", value: "$\\nu + \\varrho = n$ (⟹ irány): legyen F minimum lefogó élhalmaz, " },
          { kind: "math", value: "|F| = \\varrho" },
          { kind: "text", value: ". F komponensei csillagok (különben volna fölösleges él); minden csillagból egy élt választva " },
          { kind: "math", value: "n - \\varrho" },
          { kind: "text", value: " méretű párosítást kapunk, tehát " },
          { kind: "math", value: "\\nu \\ge n - \\varrho" },
          { kind: "text", value: ". A két irányból " },
          { kind: "math", value: "\\nu + \\varrho = n" },
          { kind: "text", value: "." },
        ],
      ],
    },
  ],

  graphs: [matchingGraph, galaiGraph, triangleGraph],

  pitfalls: [
    {
      text: [
        { kind: "text", value: "A „maximális párosítás” a vizsgán MAXIMUM méretűt jelent, nem csupán bővíthetetlent. A " },
        { kind: "math", value: "P_4" },
        { kind: "text", value: " úton a középső él bővíthetetlen, de csak 1 méretű — a maximum 2 (lásd az első interaktív ábrát)." },
      ],
    },
    {
      text: [
        { kind: "math", value: "\\varrho(G)" },
        { kind: "text", value: " (lefogó élhalmaz) csak izolált pont NÉLKÜLI gráfban értelmes, és a " },
        { kind: "math", value: "\\nu + \\varrho = n" },
        { kind: "text", value: " azonosság is csak ekkor igaz. Az " },
        { kind: "math", value: "\\alpha + \\tau = n" },
        { kind: "text", value: " viszont MINDIG igaz." },
      ],
    },
    {
      text: [
        { kind: "math", value: "\\nu \\le \\tau" },
        { kind: "text", value: " általános gráfban igaz, de nem mindig egyenlőség: háromszögben " },
        { kind: "math", value: "\\nu = 1" },
        { kind: "text", value: ", " },
        { kind: "math", value: "\\tau = 2" },
        { kind: "text", value: ". (Páros gráfban Kőnig tétele szerint lesz egyenlőség — az a 6. tétel.)" },
      ],
    },
    {
      text: "Ne keverd a négy fogalmat: párosítás és lefogó élhalmaz ÉLekről szól, független és lefogó ponthalmaz CSÚCSokról. A ν, α maximalizál; a ϱ, τ minimalizál.",
    },
    {
      text: "A komplementer-állítás (T lefogó ⟺ V∖T független) csak a csúcsos azonosságot adja közvetlenül; az éles ν + ϱ = n azonossághoz külön, párosítás↔éllefedés kétirányú érv kell.",
    },
  ],

  quiz: [
    {
      id: "05-q1",
      question:
        "Mi a különbség a független élhalmaz és a független ponthalmaz között?",
      answer:
        "A független élhalmaz (= párosítás) olyan élek halmaza, amelyek páronként nem osztanak meg csúcsot; mérete ν(G). A független ponthalmaz olyan csúcsok halmaza, amelyek között nem fut él; mérete α(G). Az egyik élekről, a másik csúcsokról szól.",
    },
    {
      id: "05-q2",
      question:
        "Miért igaz, hogy egy T csúcshalmaz pontosan akkor lefogó, ha V∖T független?",
      answer:
        "Ha T lefogó, minden élnek van végpontja T-ben, ezért V∖T két csúcsa között nem futhat él → független. Megfordítva, ha V∖T független, minden él legalább egyik vége T-ben van (különben mindkét vége a független részben lenne) → T lefogó.",
    },
    {
      id: "05-q3",
      question: "Miért igaz minden gráfra, hogy ν(G) ≤ τ(G)?",
      answer:
        "Egy maximum párosítás élei csúcsidegenek; mindegyik élt le kell fognia egy lefogó ponthalmaznak, és különböző élekhez különböző lefogó csúcs tartozik (nincs közös végpont). Ezért a lefogó ponthalmaz legalább annyi csúcsot tartalmaz, mint ahány él a párosításban van: τ ≥ ν.",
    },
    {
      id: "05-q4",
      question: "Mondj példát, ahol ν(G) < τ(G).",
      answer:
        "A háromszög (C3): legföljebb egy független él van benne, ezért ν = 1. Egyetlen csúcs viszont nem fedi mind a három élt, két csúcs kell, így τ = 2. Tehát ν = 1 < 2 = τ.",
    },
    {
      id: "05-q5",
      question: "Mit mond ki Gallai tétele, és melyik azonosság igényel feltételt?",
      answer:
        "α(G) + τ(G) = n minden n csúcsú gráfra igaz. ν(G) + ϱ(G) = n csak akkor, ha G-nek nincs izolált pontja (különben ϱ nem is értelmes). A két azonosság komplementer összefüggéseket fejez ki a csúcsokra, illetve az élekre.",
    },
    {
      id: "05-q6",
      question: "Hogyan bizonyítjuk az α + τ = n azonosságot?",
      answer:
        "A komplementer-állításból: T pontosan akkor minimális lefogó ponthalmaz, ha V∖T maximális független ponthalmaz. Egy halmaz minimalizálása ugyanaz, mint a komplementere maximalizálása, ezért τ = n − α, azaz α + τ = n.",
    },
    {
      id: "05-q7",
      question: "Miért kell a ν + ϱ = n azonossághoz az izolált pont mentesség?",
      answer:
        "A bizonyításban a maximum párosítás által nem fedett csúcsokhoz egy-egy ráilleszkedő élt választunk a lefogó élhalmazhoz. Egy izolált csúcsra viszont egyetlen él sem illeszkedik, így nem lehet lefogni — ekkor ϱ nem is létezik, és az azonosság értelmét veszti.",
    },
  ],
};
