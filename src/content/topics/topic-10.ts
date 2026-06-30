import type { Topic, GraphSpec } from "../types";
import { kruskalSteps } from "../../lib/kruskal";

/* ───────────────────────── Kruskal interaktív példa ─────────────────────────
 * A jegyzet 3.1a ábrája: 8 csúcs, 14 él. A mohó algoritmus 20 összsúlyú
 * minimális feszítőfát ad (uv, ur, wz, yz, ux, sz, vw).
 */
const kruskalNodes = [
  { id: "u", x: 16, y: 16 },
  { id: "v", x: 50, y: 16 },
  { id: "w", x: 84, y: 16 },
  { id: "r", x: 38, y: 50 },
  { id: "s", x: 62, y: 50 },
  { id: "x", x: 16, y: 84 },
  { id: "y", x: 50, y: 84 },
  { id: "z", x: 84, y: 84 },
];
const kruskalEdges = [
  { from: "u", to: "v", weight: 1 },
  { from: "v", to: "w", weight: 8 },
  { from: "u", to: "r", weight: 1 },
  { from: "v", to: "r", weight: 1 },
  { from: "v", to: "s", weight: 9 },
  { from: "w", to: "s", weight: 6 },
  { from: "u", to: "x", weight: 3 },
  { from: "w", to: "z", weight: 1 },
  { from: "r", to: "s", weight: 1 },
  { from: "r", to: "x", weight: 3 },
  { from: "r", to: "y", weight: 8 },
  { from: "s", to: "y", weight: 7 },
  { from: "s", to: "z", weight: 4 },
  { from: "x", to: "y", weight: 9 },
  { from: "y", to: "z", weight: 2 },
];

const kruskalGraph: GraphSpec = {
  id: "kruskal-demo",
  title: "Kruskal algoritmusa — minimális összsúlyú feszítőfa",
  caption:
    "Az éleket súly szerint növekvő sorrendben vizsgáljuk. Egy élt akkor veszünk be (vastag indigo), ha a két végpontja KÜLÖNBÖZŐ komponensben van; ha kört zárna, kihagyjuk (borostyán = épp vizsgált). A végén n − 1 = 7 él, összsúly 20.",
  nodes: kruskalNodes,
  edges: kruskalEdges,
  steps: kruskalSteps({
    nodeIds: kruskalNodes.map((n) => n.id),
    edges: kruskalEdges,
  }),
};

/* ──────────────────── κ vs λ szemléltető (statikus ábra) ────────────────────
 * Két háromszög egyetlen közös v csúcson keresztül.
 * v elvágó csúcs → κ(G) = 1. Nincs híd-él (minden él körben van) → λ(G) = 2.
 */
const connectivityGraph: GraphSpec = {
  id: "kappa-lambda",
  title: "$\\kappa(G)$ ≠ $\\lambda(G)$: a pont- és élösszefüggőség különbsége",
  caption:
    "Két háromszög a középső v csúcson lóg össze. v törlése szétesik a gráf → $\\kappa(G)$ = 1 (v elvágó csúcs, kiemelve). Viszont nincs híd: minden él körben van, ezért bármely EGY él törlése után összefüggő marad → $\\lambda(G)$ = 2. Mindig $\\kappa(G)$ ≤ $\\lambda(G)$.",
  nodes: [
    { id: "a", x: 18, y: 22 },
    { id: "b", x: 18, y: 78 },
    { id: "v", x: 50, y: 50 },
    { id: "c", x: 82, y: 22 },
    { id: "d", x: 82, y: 78 },
  ],
  edges: [
    { from: "a", to: "b" },
    { from: "a", to: "v" },
    { from: "b", to: "v" },
    { from: "c", to: "d" },
    { from: "c", to: "v" },
    { from: "d", to: "v" },
  ],
  frontierNodes: ["v"], // az elvágó csúcs kiemelése
};

export const topic10: Topic = {
  id: "10",
  number: 10,
  title: "Többszörös összefüggőség, élösszefüggőség; Kruskal algoritmusa",
  fullTitle:
    "Többszörös összefüggőség és élösszefüggőség, illetve $\\kappa(G)$ és $\\lambda(G)$ fogalma, Menger ezekre vonatkozó tételei (a pontösszefüggőség és $\\kappa(G)$ esetében bizonyítás nélkül). Minimális összsúlyú feszítőfa, Kruskal algoritmusa.",
  status: "ready",

  oralOpening: `A tétel **két, jól elkülönülő részből** áll.

Az első a hálózatok **megbízhatóságát** méri: hány élt vagy csúcsot bír el a gráf összefüggőség-vesztés nélkül — ez a **k-szoros él- és pontösszefüggőség**, illetve a $\\lambda(G)$ és $\\kappa(G)$ mérőszám, amelyekre [[menger|Menger tétele]] ad jellemzést ([[eldiszjunkt|éldiszjunkt]] / [[pontdiszjunkt|pontdiszjunkt]] utakkal).

A második rész egy konkrét optimalizálási feladat: a **minimális összsúlyú feszítőfa** és **Kruskal mohó algoritmusa**.

A kettőt a [[feszitofa|feszítőfa]] és az [[osszefuggo|összefüggőség]] fogalma köti össze, ezért érdemes a **definíciókkal** kezdeni, majd **Mengerrel** folytatni, végül **Kruskallal** zárni.`,

  definitions: [
    {
      term: "k-szorosan élösszefüggő gráf",
      body: [
        { kind: "text", value: "A G gráf " },
        { kind: "math", value: "k" },
        { kind: "text", value: "-szorosan élösszefüggő (" },
        { kind: "math", value: "k\\ge 1" },
        { kind: "text", value: "), ha az élei közül bárhogyan legföljebb " },
        { kind: "math", value: "k-1" },
        { kind: "text", value: " élt törölve a kapott gráf még mindig összefüggő. Szemléletesen: ennyi él meghibásodását biztosan elviseli." },
      ],
    },
    {
      term: "k-szorosan pontösszefüggő gráf",
      body: [
        { kind: "text", value: "G " },
        { kind: "math", value: "k" },
        { kind: "text", value: "-szorosan pontösszefüggő (röviden " },
        { kind: "math", value: "k" },
        { kind: "text", value: "-szorosan összefüggő), ha legalább " },
        { kind: "math", value: "k+1" },
        { kind: "text", value: " csúcsa van, és bármely legföljebb " },
        { kind: "math", value: "k-1" },
        { kind: "text", value: " csúcsot (a rájuk illeszkedő élekkel együtt) törölve összefüggő gráfot kapunk. A „legalább " },
        { kind: "math", value: "k+1" },
        { kind: "text", value: " csúcs” kikötés kell, különben egy pici teljes gráf végtelenszeresen összefüggő lenne." },
      ],
    },
    {
      term: "$\\lambda(G)$ — élösszefüggőségi szám",
      body: [
        { kind: "text", value: "A legnagyobb olyan " },
        { kind: "math", value: "k" },
        { kind: "text", value: ", amelyre G " },
        { kind: "math", value: "k" },
        { kind: "text", value: "-szorosan élösszefüggő. Azaz: " },
        { kind: "math", value: "k-1" },
        { kind: "text", value: " él törlését még kibírja, de " },
        { kind: "math", value: "k" },
        { kind: "text", value: " alkalmas él törlése már szétszedi." },
      ],
      formula: "\\lambda(G) = \\max\\{\\,k : G \\text{ } k\\text{-szorosan élösszefüggő}\\,\\}",
    },
    {
      term: "$\\kappa(G)$ — pontösszefüggőségi szám",
      body: [
        { kind: "text", value: "A legnagyobb olyan " },
        { kind: "math", value: "k" },
        { kind: "text", value: ", amelyre G " },
        { kind: "math", value: "k" },
        { kind: "text", value: "-szorosan pontösszefüggő. Mindkét szám a gráf egyfajta „biztonsági tartaléka”: minél nagyobb, annál több sérülést bír el az összefüggőség." },
      ],
      formula: "\\kappa(G) = \\max\\{\\,k : G \\text{ } k\\text{-szorosan pontösszefüggő}\\,\\}",
    },
    {
      term: "Minimális összsúlyú feszítőfa (MST)",
      body: [
        { kind: "text", value: "Adott összefüggő G és " },
        { kind: "math", value: "w:E(G)\\to\\mathbb{R}" },
        { kind: "text", value: " élsúlyozás. Keressük azt az " },
        { kind: "math", value: "F" },
        { kind: "text", value: " feszítőfát, amelyre az élek összsúlya minimális. Gyakorlatban: a legolcsóbb hálózat, amely még minden csúcsot összeköt." },
      ],
      formula: "\\min_{F \\text{ feszítőfa}} \\sum_{e \\in E(F)} w(e)",
    },
  ],

  theorems: [
    {
      name: "Menger tétele többszörös összefüggőségre",
      statement: [
        { kind: "text", value: "Legyen G irányítatlan gráf, " },
        { kind: "math", value: "k\\ge 1" },
        { kind: "text", value: ". Ekkor (i) G akkor és csak akkor k-szorosan ÉLösszefüggő, ha bármely két csúcsa között van " },
        { kind: "math", value: "k" },
        { kind: "text", value: " ÉLdiszjunkt út; (ii) G akkor és csak akkor k-szorosan PONTösszefüggő (és legalább k+1 csúcsú), ha bármely két csúcsa között van " },
        { kind: "math", value: "k" },
        { kind: "text", value: " PONTdiszjunkt út." },
      ],
      intuition:
        "A „globális” összefüggőséget (hány él/csúcs törlését bírja a gráf) átfordítja „lokális” kérdésre: hány független út fut két adott csúcs között. Ez a kapcsolat teszi a folyam-algoritmusokat is bevethetővé: a diszjunkt utak száma folyammal kiszámolható.",
      proofSketch: [
        [
          { kind: "text", value: "Elégségesség (i): ha bármely s, t között van " },
          { kind: "math", value: "k" },
          { kind: "text", value: " éldiszjunkt út, akkor legföljebb " },
          { kind: "math", value: "k-1" },
          { kind: "text", value: " él törlése egyetlen úton sem tud mindet elrontani (egy él legföljebb egy utat ront), így marad ép út → összefüggő." },
        ],
        [
          { kind: "text", value: "Szükségesség (i): ha nem lenne " },
          { kind: "math", value: "k" },
          { kind: "text", value: " éldiszjunkt út s, t között, az éldiszjunkt-utas tétel (10.4.) szerint van legföljebb " },
          { kind: "math", value: "k-1" },
          { kind: "text", value: " élű lefogó halmaz; ennek törlése elvágja s-et t-től → ellentmondás a k-szoros élösszefüggőséggel." },
        ],
        "A (ii) pontdiszjunkt eset bizonyítása analóg (a pontdiszjunkt-utas tételre támaszkodik); a vizsgán a pontösszefüggőség / $\\kappa(G)$ esete bizonyítás nélkül kérendő.",
        "Algoritmikus haszon: két rögzített csúcs közti diszjunkt utak száma folyammal polinom időben számolható, ezért $\\lambda(G)$ és $\\kappa(G)$ is polinom időben — a definíció szerinti exponenciális próbálgatás helyett.",
      ],
    },
    {
      name: "Következmény: $\\kappa(G)$ ≤ $\\lambda(G)$",
      statement: [
        { kind: "text", value: "Ha G " },
        { kind: "math", value: "k" },
        { kind: "text", value: "-szorosan pontösszefüggő, akkor " },
        { kind: "math", value: "k" },
        { kind: "text", value: "-szorosan élösszefüggő is. Ezért minden gráfra " },
        { kind: "math", value: "\\kappa(G) \\le \\lambda(G)" },
        { kind: "text", value: "." },
      ],
      formula: "\\kappa(G) \\le \\lambda(G)",
      intuition:
        "Csúcsot törölni „erősebb” rombolás, mint élt: egy csúccsal az összes rá illeszkedő él is eltűnik. Aki sok csúcstörlést kibír, az legalább annyi éltörlést is. A megfordítás NEM igaz (lásd a $\\kappa$ ≠ $\\lambda$ ábrát).",
      proofSketch: [
        "k-szoros pontösszefüggőből Menger (ii) szerint bármely két csúcs közt van k pontdiszjunkt út.",
        "A pontdiszjunkt utak egyúttal éldiszjunktak is (ha nincs közös csúcs, közös él sem lehet).",
        "Tehát bármely két csúcs közt van k éldiszjunkt út, amiből Menger (i) szerint G k-szorosan élösszefüggő.",
      ],
    },
    {
      name: "Kruskal algoritmusa optimális (3.1. Tétel)",
      statement: [
        { kind: "text", value: "Ha az F feszítőfát úgy építjük, hogy üres élhalmazból indulva mindig a két KÜLÖNBÖZŐ komponenst összekötő élek közül a legkisebb súlyút vesszük be, akkor F minimális összsúlyú feszítőfa lesz. (A mohó döntés itt kivételesen mindig optimumhoz vezet.)" },
      ],
      formula: "O(m \\log m)\\;\\text{(rendezés + unió-holvan)},\\quad O(n^2)\\;\\text{(egyszerű komponens-címke)}",
      intuition:
        "A mohóság: mindig a pillanatnyilag legolcsóbb, kört nem záró élt választjuk, és ezt sosem bánjuk meg. Az MST-problémánál ez működik — szemben a legtöbb feladattal, ahol a mohó stratégia nem optimális.",
      proofSketch: [
        "Rendezzük az éleket: w(e₁) ≤ … ≤ w(eₘ). Az algoritmus minden élt sorban megvizsgál: bevesz, ha a végpontjai különböző komponensben vannak (azaz nem zár kört).",
        "Indirekt: tegyük fel, hogy F_mohó nem optimális. Válasszunk egy F_opt minimális összsúlyú feszítőfát, amely a legtovább „követi” az algoritmus döntéseit (a 0/1 döntéssorozatuk a lehető leghosszabb kezdőszeleten egyezzen).",
        "Legyen eₖ az első él, amelyről másképp döntenek. Két eset van; mindkettő ellentmondáshoz vezet:",
        "Ha a mohó kihagyta, de F_opt benne van: akkor eₖ kört zárna a korábban közösen felvett élekkel — de F_opt fa, nincs benne kör. Ellentmondás.",
        [
          { kind: "text", value: "Ha a mohó bevette, de F_opt nem: F_opt-ban van út eₖ végpontjai közt, azon van egy " },
          { kind: "math", value: "e_\\ell" },
          { kind: "text", value: " él, amit a mohó még nem vett fel, így " },
          { kind: "math", value: "k<\\ell" },
          { kind: "text", value: ", azaz " },
          { kind: "math", value: "w(e_k)\\le w(e_\\ell)" },
          { kind: "text", value: ". Cseréljük: " },
          { kind: "math", value: "F^{*}=F_{opt}+e_k-e_\\ell" },
          { kind: "text", value: " is feszítőfa, összsúlya nem nagyobb, tehát szintén optimális — de még tovább egyezik a mohóval. Ez ellentmond F_opt választásának." },
        ],
        "Mivel egyik eset sem állhat fenn, F_mohó valóban minimális összsúlyú.",
      ],
    },
    {
      name: "$\\lambda(G)$, $\\kappa(G)$ kiszámítása polinom időben",
      statement: [
        { kind: "text", value: "A k-szoros él- és pontösszefüggőség eldöntése, és így " },
        { kind: "math", value: "\\lambda(G)" },
        { kind: "text", value: " és " },
        { kind: "math", value: "\\kappa(G)" },
        { kind: "text", value: " kiszámítása polinom időben elvégezhető — szemben a definíció szerinti exponenciális próbálgatással." },
      ],
      intuition:
        "A puszta definíció (minden ≤ k−1 elemű él-/csúcshalmazt kipróbálni) exponenciális. Menger tétele megment: két csúcs közti diszjunkt utak száma folyammal polinom időben számolható.",
      proofSketch: [
        "Két rögzített csúcs közti k éldiszjunkt/pontdiszjunkt út létezése a javítóutas (folyam) algoritmussal polinom időben eldönthető.",
        "Élösszefüggőséghez elég egy rögzített s mellett az összes t-re ellenőrizni (n−1 futtatás): ha van legföljebb k−1 élű elvágás, akkor egy s-től elválasztott t-nél kiderül.",
        "Pontösszefüggőséghez minden csúcspárra ellenőrzünk (a szomszédos párok éleit előbb töröljük, k-t eggyel csökkentjük); ez kevesebb mint n²/2 ellenőrzés → polinom.",
      ],
    },
  ],

  graphs: [kruskalGraph, connectivityGraph],

  pitfalls: [
    {
      text: [
        { kind: "text", value: "Ne keverd: " },
        { kind: "math", value: "\\kappa(G)" },
        { kind: "text", value: " a PONTokra (csúcsok törlése), " },
        { kind: "math", value: "\\lambda(G)" },
        { kind: "text", value: " az ÉLekre vonatkozik. A reláció " },
        { kind: "math", value: "\\kappa(G)\\le\\lambda(G)" },
        { kind: "text", value: ", és a megfordítás nem igaz." },
      ],
    },
    {
      text: [
        { kind: "text", value: "A k-szoros PONTösszefüggőség definíciójában kötelező a „legalább " },
        { kind: "math", value: "k+1" },
        { kind: "text", value: " csúcs” feltétel — különben kis teljes gráfok abszurd módon sokszorosan összefüggőnek számítanának." },
      ],
    },
    {
      text: "Menger tételének pontösszefüggőségi ($\\kappa$-s) iránya a vizsgán bizonyítás nélkül kérendő; az élösszefüggőségit ($\\lambda$) viszont tudni kell bizonyítani.",
    },
    {
      text: "Kruskalnál egy élt akkor veszünk be, ha KÜLÖNBÖZŐ komponensbe tartozik a két végpontja (azaz nem zár kört). Az azonos súlyú élek sorrendje szabadon választható — több, de azonos összsúlyú MST is lehet.",
    },
    {
      text: "Kruskal optimalitása kivétel: a legtöbb feladatnál a mohó stratégia NEM ad optimumot. Itt a bizonyítás (csere-érv) garantálja, ne hivatkozz pusztán a „mohó működik” intuícióra.",
    },
    {
      text: "A feszítőfának pontosan n − 1 éle van; az algoritmus megáll, amint ennyi élt összegyűjtött, a hátralévő (drágább) éleket fölösleges nézni.",
    },
  ],

  quiz: [
    {
      id: "10-q1",
      question: "Mit jelent pontosan, hogy egy gráf k-szorosan élösszefüggő?",
      answer:
        "Bármely legföljebb k − 1 él törlése után a gráf összefüggő marad. $\\lambda(G)$ a legnagyobb ilyen k: ennél kevesebb él törlését biztosan kibírja, de k alkalmas él törlése már szétszedheti.",
    },
    {
      id: "10-q2",
      question: "Miért igaz mindig, hogy $\\kappa(G)$ ≤ $\\lambda(G)$?",
      answer:
        "Mert ha G k-szorosan pontösszefüggő, akkor Menger (ii) szerint bármely két csúcs közt van k pontdiszjunkt út; ezek éldiszjunktak is, így Menger (i) szerint G k-szorosan élösszefüggő. Tehát a pontösszefüggőségi k „átöröklődik” az élösszefüggőségre. A megfordítás nem igaz.",
    },
    {
      id: "10-q3",
      question: "Adj példát olyan gráfra, ahol $\\kappa(G)$ < $\\lambda(G)$.",
      answer:
        "Két háromszög, amelyek egyetlen közös v csúcson lógnak össze. v törlése szétszedi a gráfot, ezért $\\kappa(G)$ = 1 (v elvágó csúcs). Híd-él viszont nincs (minden él körben van), így bármely egy él törlése után összefüggő marad: $\\lambda(G)$ = 2. Tehát $\\kappa$ = 1 < 2 = $\\lambda$.",
    },
    {
      id: "10-q4",
      question: "Mit mond ki Menger tétele a k-szoros élösszefüggőségre?",
      answer:
        "G pontosan akkor k-szorosan élösszefüggő, ha bármely két csúcsa között létezik k éldiszjunkt út. Ez a „globális” összefüggőséget a „lokális” diszjunkt-utak számára fordítja le.",
    },
    {
      id: "10-q5",
      question: "Hogyan dönti el Kruskal algoritmusa, hogy beveszi-e az éppen vizsgált élt?",
      answer:
        "Az éleket súly szerint növekvő sorrendben nézi. Egy élt akkor vesz be, ha a két végpontja az aktuális részgráf KÜLÖNBÖZŐ komponensében van (különben kört zárna). A komponenseket pl. csúcsonkénti C(v) címkével tartja nyilván; bevételkor egyesíti a két komponenst.",
    },
    {
      id: "10-q6",
      question: "Vázold, miért ad Kruskal mindig minimális összsúlyú feszítőfát.",
      answer:
        "Csere-érvvel, indirekt. Tegyük fel, hogy nem optimális; vegyünk egy optimális F_opt-ot, amely a legtovább egyezik a mohó döntéseivel. Az első eltérő él eₖ-nál: ha a mohó kihagyta, de F_opt-ban van, eₖ kört zárna (ellentmondás, F_opt fa). Ha a mohó bevette, de F_opt nem: F_opt-ban van út eₖ végpontjai közt egy később sorra kerülő e_ℓ éllel (w(eₖ) ≤ w(e_ℓ)); az F_opt + eₖ − e_ℓ csere ugyanolyan jó feszítőfa, de tovább egyezik a mohóval — ellentmondás. Tehát F_mohó optimális.",
    },
    {
      id: "10-q7",
      question: "Miért nem elég a definícióból kiszámolni $\\lambda(G)$-t és $\\kappa(G)$-t, és mi a megoldás?",
      answer:
        "A definíció szerint minden legföljebb k − 1 elemű él-/csúcshalmazt ki kellene próbálni, ami exponenciálisan sok eset. Menger tétele alapján viszont két csúcs közti diszjunkt utak száma folyammal polinom időben számolható, így $\\lambda(G)$ és $\\kappa(G)$ is polinom időben meghatározható.",
    },
    {
      id: "10-q8",
      question: "Mennyi a futásideje Kruskal algoritmusának, és mi határozza meg?",
      answer:
        "Az élek rendezése O(m log m); a komponens-kezeléstől függően a többi rész egyszerű címkézéssel O(n²), unió-holvan adatszerkezettel közel O(m log m). Sűrű gráfnál a rendezés vagy az n² tag dominál; a teljes futásidő polinomiális.",
    },
  ],
};
