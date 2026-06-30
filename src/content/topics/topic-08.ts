import type { Topic, GraphSpec } from "../types";
import { maxFlowSteps } from "../../lib/maxflow";

/* ════════════════════ Interaktív 1: Edmonds–Karp max folyam ════════════════
 * 6 csúcsú hálózat. A BFS-es javítóutas algoritmus 2 lépésben megtalálja a
 * maximális folyamot (m_f = 8), majd a leálláskor kijelöli a minimális
 * vágást: X = {s, a, c}, c(X) = {a→b}+{c→d} = 3+5 = 8. Tisztán mutatja a
 * Ford–Fulkerson tételt: max folyam = min vágás.
 *
 * Az él-címke f/c (folyam/kapacitás) lépésről lépésre frissül.
 */
const flowNodes = [
  { id: "s", x: 8, y: 50 },
  { id: "a", x: 36, y: 24 },
  { id: "c", x: 36, y: 76 },
  { id: "b", x: 66, y: 24 },
  { id: "d", x: 66, y: 76 },
  { id: "t", x: 92, y: 50 },
];
const flowEdges = [
  { from: "s", to: "a", weight: 4, directed: true },
  { from: "s", to: "c", weight: 5, directed: true },
  { from: "a", to: "b", weight: 3, directed: true },
  { from: "a", to: "c", weight: 2, directed: true },
  { from: "c", to: "d", weight: 5, directed: true },
  { from: "b", to: "t", weight: 4, directed: true },
  { from: "d", to: "b", weight: 3, directed: true },
  { from: "d", to: "t", weight: 5, directed: true },
];

const flowGraph: GraphSpec = {
  id: "edmonds-karp-maxflow",
  title: "Edmonds–Karp: maximális folyam keresése lépésről lépésre",
  caption:
    "Az él-címke **f/c** = aktuális folyam / kapacitás. A BFS minden körben a legkevesebb élű $s\\to t$ javítóutat keresi (borostyán), majd a folyamot a szűk keresztmetszettel ($\\delta$) növeljük. A végén m_f = 8, és az $X=\\{s,a,c\\}$ vágás kapacitása $c(X)=3+5=8$ — pontosan ennyi a max folyam. Ez a **Ford–Fulkerson tétel**: max folyam = min vágás.",
  nodes: flowNodes,
  edges: flowEdges,
  steps: maxFlowSteps({
    nodeIds: flowNodes.map((n) => n.id),
    edges: flowEdges,
    start: "s",
    target: "t",
  }),
};

/* ════════════════════ Interaktív 2: visszaél (residual) szerepe ════════════
 * Gyémánt-hálózat, ahol SZÁNDÉKOSAN rossz első utat választunk (a középső
 * u→v hídon át), hogy lássuk: a javítóutas algoritmus a VISSZAÉLLEL javítja
 * ki a korábbi „elrontott” döntést. Ez a residualis visszaél lényege.
 */
const diamondNodes = [
  { id: "s", x: 10, y: 50 },
  { id: "u", x: 45, y: 22 },
  { id: "v", x: 45, y: 78 },
  { id: "t", x: 85, y: 50 },
];
const diamondEdges = [
  { from: "s", to: "u", weight: 3, directed: true },
  { from: "s", to: "v", weight: 2, directed: true },
  { from: "u", to: "v", weight: 2, directed: true },
  { from: "u", to: "t", weight: 2, directed: true },
  { from: "v", to: "t", weight: 3, directed: true },
];

const diamondGraph: GraphSpec = {
  id: "residual-backedge-demo",
  title: "Miért kell a VISSZAÉL? — egy „elrontott” döntés kijavítása",
  caption:
    "Itt **szándékosan** a középső $u\\to v$ hídon küldünk először folyamot — ez később útban lesz. Amikor elakadunk, a maradékhálózat **visszaéle** ($v\\to u$, a betöltött $u\\to v$ folyam visszavonása) megnyit egy új $s\\to v\\to u\\to t$ javítóutat. A folyam így mégis eléri a maximumot (m_f = 5). Tanulság: a visszaél = „meggondolhatjuk magunkat”.",
  nodes: diamondNodes,
  edges: diamondEdges,
  steps: maxFlowSteps({
    nodeIds: diamondNodes.map((n) => n.id),
    edges: diamondEdges,
    start: "s",
    target: "t",
    forcedPaths: [
      ["s", "u", "v", "t"],
      ["s", "u", "t"],
      ["s", "v", "t"],
      ["s", "v", "u", "t"],
    ],
  }),
};

/* ════════════════════ Statikus 3: vágás mint felső korlát ══════════════════
 * Ugyanaz a fő hálózat, de egy NEM optimális vágást emelünk ki (X = {s}),
 * hogy lássuk: c(X) = 4+5 = 9 ≥ 8 = m_f. Minden vágás felső korlát; a
 * minimum éri el a maximumot.
 */
const cutGraph: GraphSpec = {
  id: "cut-upper-bound",
  title: "Minden vágás felső korlát a folyamra",
  caption:
    "Itt az $X=\\{s\\}$ vágást emeljük ki (csak a forrás). Az $X$-ből kilépő élek: $s\\to a$ (4) és $s\\to c$ (5), tehát $c(X)=9$. Ez nagyobb a max folyamnál (8) — vagyis NEM minimális vágás, de így is **felső korlát**: bármely folyam $\\le 9$. A minimális vágás ($c=8$) az, amelyik pontosan eléri a max folyamot.",
  nodes: flowNodes,
  edges: flowEdges,
  steps: [
    {
      explanation:
        "Az X = {s} vágás (csak a forrás, borostyán). Az X-ből kilépő élek: s→a (kapacitás 4) és s→c (kapacitás 5), tehát c(X) = 9. Ez felső korlát minden folyamra (m_f ≤ 9), de NEM minimális — a tényleges max folyam 8.",
      frontierNodes: ["s"],
      frontierEdges: [
        { from: "s", to: "a" },
        { from: "s", to: "c" },
      ],
    },
  ],
};

export const topic08: Topic = {
  id: "08",
  number: 8,
  title: "Hálózatok, folyamok, Ford–Fulkerson, Edmonds–Karp",
  fullTitle:
    "Hálózat, folyam és st-vágás fogalma, folyam értéke, vágás kapacitása. Algoritmus maximális folyam és minimális vágás megkeresésére, Ford–Fulkerson tétel, Edmonds–Karp tétel (biz. nélkül). Egészértékűségi lemma.",
  status: "ready",

  oralOpening: `Ezt a tételt érdemes **algoritmussal vezetni**. Először tisztázom a négy alapfogalmat: mi a **hálózat**, mi a **folyam** és annak **értéke**, mi az **st-vágás** és annak **kapacitása**.

A kulcsmegfigyelés, hogy **minden** $f$ folyamra és **minden** $X$ vágásra $m_f \\le c(X)$ — vagyis bármelyik vágás kapacitása felső korlát a folyam értékére. Ebből már sejthető a fő tétel: a két optimum találkozik.

Ezután jön a **javítóutas algoritmus** a **maradékhálózat** (segédgráf) segítségével, és a fő tétel — a **[[ford-fulkerson|Ford–Fulkerson tétel]]**: a maximális folyam értéke egyenlő a minimális st-vágás kapacitásával. Végül a hatékony útválasztásról szóló **[[edmonds-karp|Edmonds–Karp tétel]]** (biz. nélkül) és az **[[egeszertekusegi-lemma|egészértékűségi lemma]]** zárja a felépítést.`,

  definitions: [
    {
      term: "Hálózat",
      body: [
        { kind: "text", value: "A " },
        { kind: "math", value: "(G, s, t, c)" },
        { kind: "text", value: " négyes hálózat, ahol " },
        { kind: "math", value: "G" },
        { kind: "text", value: " irányított gráf, " },
        { kind: "math", value: "s" },
        { kind: "text", value: " a termelő (forrás) és " },
        { kind: "math", value: "t" },
        { kind: "text", value: " a fogyasztó (nyelő) két különböző csúcs, valamint " },
        { kind: "math", value: "c : E \\to \\mathbb{R}_{\\ge 0}" },
        { kind: "text", value: " a kapacitásfüggvény (minden élhez nemnegatív kapacitás)." },
      ],
      formula: "(G,\\,s,\\,t,\\,c), \\qquad c : E(G) \\to \\mathbb{R}_{\\ge 0}",
    },
    {
      term: "Folyam és értéke, $m_f$",
      body: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "f : E \\to \\mathbb{R}_{\\ge 0}" },
        { kind: "text", value: " függvény folyam, ha (1) kapacitáskorlát: " },
        { kind: "math", value: "0 \\le f(e) \\le c(e)" },
        { kind: "text", value: " minden élre, és (2) megmaradás: minden " },
        { kind: "math", value: "v \\ne s,t" },
        { kind: "text", value: " csúcsra a befolyó és kifolyó folyam összege egyenlő. A folyam " },
        { kind: "math", value: "m_f" },
        { kind: "text", value: " értéke az " },
        { kind: "math", value: "s" },
        { kind: "text", value: "-ből kilépő mínusz az " },
        { kind: "math", value: "s" },
        { kind: "text", value: "-be belépő folyam (ekvivalensen a " },
        { kind: "math", value: "t" },
        { kind: "text", value: "-be nettó beérkező mennyiség)." },
      ],
      formula:
        "m_f = \\sum_{e \\text{ kilép } s} f(e) \\; - \\sum_{e \\text{ belép } s} f(e)",
    },
    {
      term: "st-vágás",
      body: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "X \\subseteq V(G)" },
        { kind: "text", value: " csúcshalmaz st-vágás, ha " },
        { kind: "math", value: "s \\in X" },
        { kind: "text", value: " és " },
        { kind: "math", value: "t \\notin X" },
        { kind: "text", value: ". A vágás tehát kettéosztja a csúcsokat egy forrás-oldalra (" },
        { kind: "math", value: "X" },
        { kind: "text", value: ") és egy nyelő-oldalra (" },
        { kind: "math", value: "V \\setminus X" },
        { kind: "text", value: ")." },
      ],
      formula: "s \\in X, \\qquad t \\notin X",
    },
    {
      term: "Vágás kapacitása, $c(X)$",
      body: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "X" },
        { kind: "text", value: " vágás kapacitása az " },
        { kind: "math", value: "X" },
        { kind: "text", value: "-ből " },
        { kind: "math", value: "V \\setminus X" },
        { kind: "text", value: "-be KILÉPŐ élek kapacitásainak összege. FIGYELEM: csak a kifelé menő élek számítanak; a visszafelé (befelé) menők NEM." },
      ],
      formula: "c(X) = \\sum_{\\substack{e=(u,v) \\\\ u \\in X,\\, v \\notin X}} c(e)",
    },
    {
      term: "Maradékhálózat (segédgráf), javítóút",
      body: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "f" },
        { kind: "text", value: " folyamhoz tartozó " },
        { kind: "math", value: "H_f" },
        { kind: "text", value: " maradékhálózat: minden " },
        { kind: "math", value: "e=(u,v)" },
        { kind: "text", value: " élhez, ha " },
        { kind: "math", value: "f(e) < c(e)" },
        { kind: "text", value: ", akkor egy " },
        { kind: "math", value: "u \\to v" },
        { kind: "text", value: " ELŐREÉL kerül be " },
        { kind: "math", value: "c(e)-f(e)" },
        { kind: "text", value: " maradékkapacitással; ha " },
        { kind: "math", value: "f(e) > 0" },
        { kind: "text", value: ", akkor egy " },
        { kind: "math", value: "v \\to u" },
        { kind: "text", value: " VISSZAÉL " },
        { kind: "math", value: "f(e)" },
        { kind: "text", value: " kapacitással (a már elküldött folyam visszavonható). A javítóút egy irányított " },
        { kind: "math", value: "s \\to t" },
        { kind: "text", value: " út " },
        { kind: "math", value: "H_f" },
        { kind: "text", value: "-ben." },
      ],
    },
  ],

  theorems: [
    {
      name: "Folyam–vágás egyenlőtlenség: $m_f \\le c(X)$",
      statement: [
        { kind: "text", value: "Minden " },
        { kind: "math", value: "f" },
        { kind: "text", value: " folyamra és minden " },
        { kind: "math", value: "X" },
        { kind: "text", value: " st-vágásra " },
        { kind: "math", value: "m_f \\le c(X)" },
        { kind: "text", value: ". Vagyis bármely vágás kapacitása felső korlát minden folyam értékére." },
      ],
      formula: "m_f \\le c(X) \\quad (\\forall f,\\, \\forall X)",
      intuition:
        "A folyamnak valahol át kell lépnie az X és V∖X határt, hogy s-ből t-be jusson. Ezen a határon legföljebb c(X) fér át. Ezért ez a leggyengébb láncszem korlátozza a teljes átvitelt — pont mint egy szűk híd a forgalmat.",
      proofSketch: [
        [
          { kind: "text", value: "A megmaradás miatt " },
          { kind: "math", value: "m_f" },
          { kind: "text", value: " kifejezhető a vágáson átmenő nettó folyammal: " },
          { kind: "math", value: "m_f = \\sum_{\\text{kilép } X} f(e) - \\sum_{\\text{belép } X} f(e)" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "text", value: "A kilépő tag legföljebb a kapacitások összege (" },
          { kind: "math", value: "f(e)\\le c(e)" },
          { kind: "text", value: "), a belépő tag pedig nemnegatív, ezért elhagyva csak növelünk: " },
          { kind: "math", value: "m_f \\le \\sum_{\\text{kilép } X} c(e) = c(X)" },
          { kind: "text", value: "." },
        ],
        "Következmény: ha valaha találunk egy folyamot és egy vágást azonos értékkel, akkor MINDKETTŐ optimális (a folyam maximális, a vágás minimális).",
      ],
    },
    {
      name: "Javítóutas algoritmus (Ford–Fulkerson módszer)",
      statement: [
        { kind: "text", value: "A maximális folyamot iteratívan építjük: amíg a " },
        { kind: "math", value: "H_f" },
        { kind: "text", value: " maradékhálózatban van " },
        { kind: "math", value: "s \\to t" },
        { kind: "text", value: " javítóút, a folyamot az út menti minimális maradékkapacitással (" },
        { kind: "math", value: "\\delta" },
        { kind: "text", value: ") megnöveljük az előreéleken, és csökkentjük a visszaéleken." },
      ],
      intuition:
        "A visszaél a lényeg: ha egy korábbi lépésben „rossz” irányba küldtünk folyamot, a visszaél lehetővé teszi, hogy meggondoljuk magunkat és átirányítsuk. Ezért nem ragad be az algoritmus rossz lokális döntésnél. A 2. interaktív ábra pontosan ezt mutatja.",
      proofSketch: [
        [
          { kind: "text", value: "1. Induljunk az azonosan nulla folyamból: " },
          { kind: "math", value: "f(e)=0" },
          { kind: "text", value: " minden élen." },
        ],
        [
          { kind: "text", value: "2. Építsük fel " },
          { kind: "math", value: "H_f" },
          { kind: "text", value: "-et, és keressünk benne egy " },
          { kind: "math", value: "P" },
          { kind: "text", value: " javítóutat " },
          { kind: "math", value: "s" },
          { kind: "text", value: "-ből " },
          { kind: "math", value: "t" },
          { kind: "text", value: "-be. Ha nincs ilyen: STOP." },
        ],
        [
          { kind: "text", value: "3. Legyen " },
          { kind: "math", value: "\\delta" },
          { kind: "text", value: " a " },
          { kind: "math", value: "P" },
          { kind: "text", value: " menti maradékkapacitások minimuma. Az előreéleken " },
          { kind: "math", value: "+\\delta" },
          { kind: "text", value: ", a visszaéleken " },
          { kind: "math", value: "-\\delta" },
          { kind: "text", value: " az eredeti él folyamára. Ugorj a 2. lépésre." },
        ],
        "A folyam értéke minden körben legalább δ-val nő, ezért egész kapacitásoknál az eljárás biztosan véges.",
      ],
    },
    {
      name: "Ford–Fulkerson tétel (max folyam = min vágás)",
      statement: [
        { kind: "text", value: "Minden " },
        { kind: "math", value: "(G,s,t,c)" },
        { kind: "text", value: " hálózatban a maximális folyam értéke megegyezik a minimális st-vágás kapacitásával: " },
        { kind: "math", value: "\\max_f m_f = \\min_X c(X)" },
        { kind: "text", value: "." },
      ],
      formula: "\\max\\{m_f : f \\text{ folyam}\\} = \\min\\{c(X) : X \\text{ st-vágás}\\}",
      intuition:
        "Ez a tétel két optimalizálási feladatot köt össze (egy maximalizálást és egy minimalizálást) — ezért „minimax” (vagy dualitás) jellegű. A bizonyítás ráadásul KONSTRUKTÍV: a leállt algoritmus rögtön kiad egy optimális vágást.",
      proofSketch: [
        [
          { kind: "text", value: "A „≤” irány az előző tétel: minden folyam ≤ minden vágás, így a max ≤ a min." },
        ],
        [
          { kind: "text", value: "A „=” irányhoz futtassuk a javítóutas algoritmust leállásig. Legyen " },
          { kind: "math", value: "X = \\{v : v \\text{ elérhető } s\\text{-ből } H_f\\text{-ben}\\}" },
          { kind: "text", value: ". Ez st-vágás, mert " },
          { kind: "math", value: "t \\notin X" },
          { kind: "text", value: " (különben volna javítóút)." },
        ],
        [
          { kind: "text", value: "A leállás miatt az " },
          { kind: "math", value: "X" },
          { kind: "text", value: "-ből kilépő eredeti élek telítettek (" },
          { kind: "math", value: "f(e)=c(e)" },
          { kind: "text", value: "), az " },
          { kind: "math", value: "X" },
          { kind: "text", value: "-be belépőkön pedig " },
          { kind: "math", value: "f(e)=0" },
          { kind: "text", value: ". Ezért " },
          { kind: "math", value: "m_f = c(X)" },
          { kind: "text", value: " — a folyam és a vágás egyenlő, tehát mindkettő optimális." },
        ],
      ],
    },
    {
      name: "Edmonds–Karp tétel (biz. nélkül)",
      statement: [
        { kind: "text", value: "Ha minden lépésben a maradékhálózat egy LEGRÖVIDEBB (legkevesebb élű) javítóútját választjuk — pl. BFS-sel —, akkor az eljárás legföljebb " },
        { kind: "math", value: "n \\cdot m" },
        { kind: "text", value: " javítólépés után megáll, így a teljes futásidő " },
        { kind: "math", value: "O(n \\cdot m^2)" },
        { kind: "text", value: " (a kapacitásoktól függetlenül polinomiális)." },
      ],
      formula: "\\text{lépésszám} \\le n\\cdot m, \\qquad \\text{összidő } O(n\\cdot m^2)",
      intuition:
        "A nyers Ford–Fulkerson rosszul választott (pl. mindig a hídon átmenő) utakkal nagyon sok lépést tehet. Az Edmonds–Karp recept — mindig a LEGRÖVIDEBB út — garantálja a polinomiális lépésszámot. Vizsgán: Ford–Fulkerson a tétel és a módszer, Edmonds–Karp a biztos útválasztási stratégia.",
      proofSketch: [
        "A bizonyítás a tételsor szerint nem szükséges.",
        "A kulcsötlet: a legrövidebb javítóutak hossza monoton nő, és minden élhossznál csak korlátozottan sokszor telítődhet egy él — innen jön az n·m korlát.",
      ],
    },
    {
      name: "Egészértékűségi lemma",
      statement: [
        { kind: "text", value: "Ha minden kapacitás egész (" },
        { kind: "math", value: "c(e) \\in \\mathbb{Z}" },
        { kind: "text", value: "), akkor (i) létezik egészértékű maximális folyam, és (ii) a 0 folyamból indított javítóutas algoritmus pont ilyen egész maximális folyamot talál." },
      ],
      intuition:
        "Ez teszi a folyamot diszkrét feladatok eszközévé: ha egész a kapacitás, az optimum is megvalósítható egész „csomagokkal”. Ez a 9. tétel diszjunkt-utas tételeinek alapja: ott c≡1, és a 0/1 folyamból olvashatók ki az utak.",
      proofSketch: [
        [
          { kind: "text", value: "Induljunk a 0 folyamból (egész). Ha " },
          { kind: "math", value: "f" },
          { kind: "text", value: " és " },
          { kind: "math", value: "c" },
          { kind: "text", value: " egészek, akkor minden maradékkapacitás egész, ezért a " },
          { kind: "math", value: "\\delta" },
          { kind: "text", value: " (egész értékek minimuma/különbsége) is egész." },
        ],
        [
          { kind: "text", value: "A javítás egész " },
          { kind: "math", value: "\\delta" },
          { kind: "text", value: "-val növel/csökkent, így " },
          { kind: "math", value: "f" },
          { kind: "text", value: " végig egész marad. Leálláskor (FF-tétel) maximális — tehát van egész maximális folyam." },
        ],
        "Vigyázat: ettől még NEM minden maximális folyam egész; csak azt állítjuk, hogy LÉTEZIK egész optimum, és az algoritmus ilyet ad.",
      ],
    },
  ],

  graphs: [flowGraph, diamondGraph, cutGraph],

  pitfalls: [
    {
      text: [
        { kind: "text", value: "A vágás kapacitása KAPACITÁSösszeg, nem folyamszintű összeg — és csak az " },
        { kind: "math", value: "X" },
        { kind: "text", value: "-ből KILÉPŐ élek számítanak, a visszafelé menők nem." },
      ],
    },
    {
      text: "A maradékhálózat VISSZAÉLE azt jelenti, hogy egy korábbi folyamot részben vagy egészben visszavonhatunk. Enélkül az algoritmus rossz korai döntésnél beragadhatna (lásd a 2. interaktív ábrát).",
    },
    {
      text: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "m_f \\le c(X)" },
        { kind: "text", value: " MINDEN folyamra és MINDEN vágásra igaz; az egyenlőség az, ami egyszerre bizonyítja a folyam maximalitását ÉS a vágás minimalitását." },
      ],
    },
    {
      text: "Ford–Fulkerson a tétel és a módszer; Edmonds–Karp a konkrét, polinomiális futásidőt garantáló útválasztás (mindig a legrövidebb javítóút, BFS-sel). A két nevet ne keverd össze.",
    },
    {
      text: "Egész kapacitások esetén LÉTEZIK egész maximális folyam, és a javítóutas algoritmus ilyet talál — de ettől még nem minden maximális folyam egész. Az állítást pontosan kell kimondani.",
    },
    {
      text: [
        { kind: "text", value: "A folyammegmaradás CSAK a belső csúcsokra (" },
        { kind: "math", value: "v \\ne s,t" },
        { kind: "text", value: ") vonatkozik; " },
        { kind: "math", value: "s" },
        { kind: "text", value: "-nél és " },
        { kind: "math", value: "t" },
        { kind: "text", value: "-nél éppen a különbség adja a folyam értékét." },
      ],
    },
  ],

  quiz: [
    {
      id: "8-q1",
      question: "Mi a hálózat, és mi a folyam két feltétele?",
      answer:
        "A hálózat egy (G, s, t, c) négyes: G irányított gráf, s a termelő/forrás, t a fogyasztó/nyelő (két különböző csúcs), c : E → ℝ≥0 a kapacitásfüggvény. Az f : E → ℝ≥0 függvény folyam, ha (1) kapacitáskorlát: 0 ≤ f(e) ≤ c(e) minden élre, és (2) megmaradás: minden v ≠ s,t belső csúcsra a befolyó folyam összege egyenlő a kifolyóéval.",
    },
    {
      id: "8-q2",
      question: "Hogyan definiáljuk a folyam értékét (m_f)?",
      answer:
        "m_f az s-ből kilépő folyam összege mínusz az s-be belépő folyam összege. A megmaradás miatt ez egyenlő a t-be nettó beérkező mennyiséggel is (t-be belépő mínusz t-ből kilépő).",
    },
    {
      id: "8-q3",
      question: "Mi az st-vágás és mi a kapacitása? Mire kell figyelni?",
      answer:
        "Az X ⊆ V halmaz st-vágás, ha s ∈ X és t ∉ X. A kapacitása c(X) = az X-ből V∖X-be KILÉPŐ élek kapacitásainak összege. Fontos: csak a kifelé menő élek számítanak (a visszafelé menők nem), és kapacitásokat adunk össze, nem folyamértékeket.",
    },
    {
      id: "8-q4",
      question: "Miért igaz minden folyamra és vágásra, hogy m_f ≤ c(X)?",
      answer:
        "A megmaradás miatt m_f egyenlő a vágáson átmenő nettó folyammal: a kilépő éleken átmenő folyam mínusz a belépőkön átmenő. A kilépő tag legföljebb a kapacitások összege (f ≤ c), a belépő tag pedig nemnegatív, így elhagyva csak nő a becslés. Ezért m_f ≤ c(X). Következmény: ha egy folyam és egy vágás értéke egyenlő, mindkettő optimális.",
    },
    {
      id: "8-q5",
      question: "Hogyan épül fel a maradékhálózat (segédgráf) H_f?",
      answer:
        "Minden e=(u,v) eredeti élhez: ha f(e) < c(e), akkor bekerül egy u→v ELŐREÉL c(e)−f(e) maradékkapacitással; ha f(e) > 0, akkor bekerül egy v→u VISSZAÉL f(e) kapacitással (a már elküldött folyam visszavonható). A javítóút egy irányított s→t út H_f-ben.",
    },
    {
      id: "8-q6",
      question: "Írd le a javítóutas (Ford–Fulkerson) algoritmust, és mire jó a visszaél.",
      answer:
        "1) f ← 0 minden élen. 2) Építsd fel H_f-et, keress benne egy P: s→t javítóutat; ha nincs, állj le. 3) δ ← a P menti maradékkapacitások minimuma; növeld f-et δ-val az előreéleken, csökkentsd a visszaéleken; ismételd. A visszaél azért fontos, mert lehetővé teszi egy korábbi „rossz” döntés visszavonását/átirányítását, így az algoritmus nem ragad be rossz lokális választásnál.",
    },
    {
      id: "8-q7",
      question: "Mit állít a Ford–Fulkerson tétel, és hogyan kapunk minimális vágást a leálláskor?",
      answer:
        "A tétel: max{m_f} = min{c(X)}, azaz a maximális folyam értéke egyenlő a minimális st-vágás kapacitásával. Leálláskor legyen X = az s-ből H_f-ben elérhető csúcsok halmaza. Ez st-vágás (t ∉ X, különben lenne javítóút), az X-ből kilépő eredeti élek telítettek, a belépőkön f=0, ezért m_f = c(X) — vagyis X minimális vágás.",
    },
    {
      id: "8-q8",
      question: "Mit mond az Edmonds–Karp tétel, és miben más, mint a Ford–Fulkerson?",
      answer:
        "Edmonds–Karp: ha mindig a LEGRÖVIDEBB (legkevesebb élű) javítóutat választjuk (BFS-sel), akkor legföljebb n·m javítólépés után megáll, összidő O(n·m²) — a kapacitások nagyságától függetlenül polinomiális. Ford–Fulkerson maga a tétel és a módszer (tetszőleges javítóút-választással); Edmonds–Karp a konkrét, polinomiális futásidőt biztosító útválasztási stratégia. (Edmonds–Karp biz. nélkül.)",
    },
    {
      id: "8-q9",
      question: "Mit mond pontosan az egészértékűségi lemma, és miért fontos?",
      answer:
        "Ha minden c(e) egész, akkor (i) létezik egészértékű maximális folyam, és (ii) a 0 folyamból indított javítóutas algoritmus ilyet talál. Indok: egész f és c mellett minden maradékkapacitás egész, így δ is egész, és a javítás egész marad. Fontos, mert ez teszi a folyamot diszkrét feladatok eszközévé — pl. a 9. tételben c≡1 mellett a 0/1 folyamból éldiszjunkt utak olvashatók ki. (Vigyázat: nem minden max folyam egész, csak van ilyen.)",
    },
    {
      id: "8-q10",
      question: "A fő interaktív hálózatban miért éppen 8 a maximális folyam, és melyik a minimális vágás?",
      answer:
        "A BFS-es javítóutas algoritmus két utat talál: s→a→b→t (δ=3) és s→c→d→t (δ=5), összesen m_f = 8. Leálláskor a maradékhálózatban s-ből csak {s, a, c} érhető el, ez a minimális vágás: a kilépő élek a→b (3) és c→d (5), így c(X) = 8 = m_f — pont a Ford–Fulkerson tétel.",
    },
  ],
};
