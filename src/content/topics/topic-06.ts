import type { Topic, GraphSpec, GraphStep } from "../types";

/* ════════════════════════════════════════════════════════════════════════════
 * 6. TÉTEL — Párosítások páros gráfban: javítóutas algoritmus, Kőnig, Hall,
 * Frobenius. A példák a jegyzet 7.2 szakaszának felépítését követik
 * (7.13–7.25), de tanulásra optimalizált, léptethető formában.
 * Bal oldal = A osztály (x≈25), jobb oldal = B osztály (x≈75).
 * ════════════════════════════════════════════════════════════════════════════
 */

/* ───────────── Interaktív 1: a javítóutas algoritmus lépésről lépésre ────────
 * 3+3 csúcsú páros gráf. A mohó kezdés beragad (a1 nem kap párt), majd egy
 * ÖT élű javítóút mentén egyetlen lépésben teljes párosítást kapunk.
 * Tanulság: a javítóút "felbontja" a meglévő párokat, és eggyel növeli M-et.
 */
const augNodes = [
  { id: "a1", label: "a₁", x: 25, y: 18 },
  { id: "a2", label: "a₂", x: 25, y: 50 },
  { id: "a3", label: "a₃", x: 25, y: 82 },
  { id: "b1", label: "b₁", x: 75, y: 18 },
  { id: "b2", label: "b₂", x: 75, y: 50 },
  { id: "b3", label: "b₃", x: 75, y: 82 },
];
const augEdges = [
  { from: "a1", to: "b1" },
  { from: "a2", to: "b1" },
  { from: "a2", to: "b2" },
  { from: "a3", to: "b2" },
  { from: "a3", to: "b3" },
];

const augmentingSteps: GraphStep[] = [
  {
    explanation:
      "Adott a G = (A, B; E) páros gráf. Cél: maximum méretű párosítás (páronként csúcsidegen élek). Üres párosításból indulunk, M = ∅.",
  },
  {
    explanation:
      "Mohó lépés: a₂ és b₁ is szabad, az a₂–b₁ él egyik végét sem fedi M. (Borostyán = épp vizsgált él.)",
    frontierEdges: [{ from: "a2", to: "b1" }],
  },
  {
    explanation:
      "a₂–b₁ bekerül a párosításba (vastag indigó = M-beli él). M = {a₂–b₁}.",
    finalizedEdges: [{ from: "a2", to: "b1" }],
    finalizedNodes: ["a2", "b1"],
  },
  {
    explanation:
      "Újabb mohó lépés: a₃ és b₂ is szabad, vegyük be az a₃–b₂ élt.",
    finalizedEdges: [{ from: "a2", to: "b1" }],
    finalizedNodes: ["a2", "b1"],
    frontierEdges: [{ from: "a3", to: "b2" }],
  },
  {
    explanation:
      "M = {a₂–b₁, a₃–b₂}, mérete 2. DE: a₁ még szabad, és egyetlen szomszédja (b₁) már foglalt. Mohón nincs több lépés — pedig M nem maximális!",
    finalizedEdges: [
      { from: "a2", to: "b1" },
      { from: "a3", to: "b2" },
    ],
    finalizedNodes: ["a2", "b1", "a3", "b2"],
    frontierNodes: ["a1"],
  },
  {
    explanation:
      "Javítóutat keresünk a szabad a₁-ből (módosított BFS). Alternálva lépünk: nem-M élen A→B, M-élen B→A. Az út: a₁ –b₁ (nem-M) –a₂ (M) –b₂ (nem-M) –a₃ (M) –b₃ (nem-M). b₃ SZABAD → ez javítóút!",
    finalizedEdges: [
      { from: "a2", to: "b1" },
      { from: "a3", to: "b2" },
    ],
    frontierEdges: [
      { from: "a1", to: "b1" },
      { from: "a2", to: "b1" },
      { from: "a2", to: "b2" },
      { from: "a3", to: "b2" },
      { from: "a3", to: "b3" },
    ],
    frontierNodes: ["a1", "b3"],
  },
  {
    explanation:
      "Javítás: az út M-beli (páros sorszámú) éleit kivesszük, a nem-M (páratlan sorszámú) éleit betesszük. M = {a₁–b₁, a₂–b₂, a₃–b₃}, mérete 3. Teljes párosítás, ν(G) = 3. A javítóút mindig pontosan eggyel növeli M-et.",
    finalizedEdges: [
      { from: "a1", to: "b1" },
      { from: "a2", to: "b2" },
      { from: "a3", to: "b3" },
    ],
    finalizedNodes: ["a1", "a2", "a3", "b1", "b2", "b3"],
  },
];

const augmentingGraph: GraphSpec = {
  id: "augmenting-path-algorithm",
  title: "A javítóutas algoritmus: egy ötélű javítóút",
  caption:
    "Vastag indigó = párosítás (M), borostyán = épp vizsgált él/csúcs. A mohó kezdés beragad ($a_1$ nem kap párt), de a szabad $a_1$-ből szabad $b_3$-ba vezető **javítóút** mentén a párok átrendezésével teljes párosítást kapunk. A javítóút páratlan hosszú, eggyel több nem-M éle van, mint M-beli — ezért a csere után $|M|$ pontosan eggyel nő.",
  nodes: augNodes,
  edges: augEdges,
  steps: augmentingSteps,
};

/* ───────────── Interaktív 2: Kőnig-tanú + Hall sérülése egy K(3,2)-ben ────────
 * Teljes páros gráf A={a1,a2,a3}, B={b1,b2}. Itt ν = τ = 2 (Kőnig), és
 * X = A-ra |N(X)| = 2 < 3 = |X| (Hall sérül → nincs A-t lefedő párosítás).
 * Egyetlen ábra két tételhez.
 */
const konigNodes = [
  { id: "a1", label: "a₁", x: 25, y: 18 },
  { id: "a2", label: "a₂", x: 25, y: 50 },
  { id: "a3", label: "a₃", x: 25, y: 82 },
  { id: "b1", label: "b₁", x: 75, y: 32 },
  { id: "b2", label: "b₂", x: 75, y: 68 },
];
const konigEdges = [
  { from: "a1", to: "b1" },
  { from: "a1", to: "b2" },
  { from: "a2", to: "b1" },
  { from: "a2", to: "b2" },
  { from: "a3", to: "b1" },
  { from: "a3", to: "b2" },
];

const konigSteps: GraphStep[] = [
  {
    explanation:
      "Teljes páros gráf: A = {a₁,a₂,a₃}, B = {b₁,b₂}, minden A-csúcs mindkét B-csúcshoz kötve. Mekkora a maximum párosítás?",
  },
  {
    explanation:
      "Maximum párosítás: M = {a₁–b₁, a₂–b₂} (indigó). Több nem fér el, mert csak két B-csúcs van, és minden M-él külön B-csúcsot fed. Tehát ν(G) = 2. a₃ szükségképpen fedetlen marad.",
    finalizedEdges: [
      { from: "a1", to: "b1" },
      { from: "a2", to: "b2" },
    ],
    finalizedNodes: ["a1", "b1", "a2", "b2"],
    frontierNodes: ["a3"],
  },
  {
    explanation:
      "Lefogó ponthalmaz: X = {b₁, b₂} (borostyán) minden élt lefog, mert minden él valamelyik B-csúcsba fut. Tehát τ(G) ≤ 2, és mivel ν ≤ τ mindig, τ(G) = 2. Kőnig: ν(G) = τ(G) = 2.",
    finalizedEdges: [
      { from: "a1", to: "b1" },
      { from: "a2", to: "b2" },
    ],
    frontierNodes: ["b1", "b2"],
  },
  {
    explanation:
      "Hall sérül: X = {a₁,a₂,a₃} esetén N(X) = {b₁,b₂}, így |N(X)| = 2 < 3 = |X|. Ezért NINCS A-t lefedő párosítás (a₃ mindig kimarad). A Kőnig-tanú a kis lefogó ponthalmaz: |X| = 2 < |A| = 3.",
    frontierNodes: ["a1", "a2", "a3"],
  },
];

const konigGraph: GraphSpec = {
  id: "konig-hall-certificate",
  title: "Kőnig tanúja és Hall sérülése egy $K_{3,2}$-ben",
  caption:
    "Maximum párosítás (indigó): $\\{a_1b_1, a_2b_2\\}$, ezért $\\nu = 2$. Lefogó ponthalmaz (borostyán): $\\{b_1,b_2\\}$, ezért $\\tau = 2$ — ez **Kőnig tétele**: $\\nu = \\tau$. Ugyanitt $X = A$-ra $|N(X)| = 2 < 3 = |X|$, így **Hall feltétele sérül**, és nincs $A$-t lefedő párosítás: $a_3$ mindig kimarad. A javítóutas algoritmus leállásakor a kapott $|M|$ méretű lefogó ponthalmaz a tanú $M$ maximalitására.",
  nodes: konigNodes,
  edges: konigEdges,
  steps: konigSteps,
};

/* ───────────── Interaktív 3: Frobenius/d-reguláris → teljes párosítás ─────────
 * 2-reguláris páros gráf (hatkör A-B-A-B...). Minden fok 2, |A|=|B|=3.
 * Demonstrálja a 7.25. Következményt: reguláris páros gráfban van teljes
 * párosítás (Hall mindig teljesül).
 */
const regNodes = [
  { id: "a1", label: "a₁", x: 25, y: 18 },
  { id: "a2", label: "a₂", x: 25, y: 50 },
  { id: "a3", label: "a₃", x: 25, y: 82 },
  { id: "b1", label: "b₁", x: 75, y: 18 },
  { id: "b2", label: "b₂", x: 75, y: 50 },
  { id: "b3", label: "b₃", x: 75, y: 82 },
];
const regEdges = [
  { from: "a1", to: "b1" },
  { from: "a2", to: "b1" },
  { from: "a2", to: "b2" },
  { from: "a3", to: "b2" },
  { from: "a3", to: "b3" },
  { from: "a1", to: "b3" },
];

const regularSteps: GraphStep[] = [
  {
    explanation:
      "2-reguláris páros gráf: minden csúcs foka pontosan 2 (egy A-B-A-B… hatkör). Mivel d-reguláris, |E| = d·|A| = d·|B|, ezért |A| = |B| = 3.",
  },
  {
    explanation:
      "Hall mindig teljesül d-reguláris páros gráfban: bármely X ⊆ A-ból d·|X| él indul N(X)-be, és N(X) minden csúcsára ≤ d él illeszkedhet, így d·|X| ≤ d·|N(X)|, azaz |X| ≤ |N(X)|.",
    frontierNodes: ["a1", "a2", "a3"],
  },
  {
    explanation:
      "Frobenius (|A|=|B| + Hall) szerint van TELJES párosítás. Egy lehetséges: M = {a₁–b₁, a₂–b₂, a₃–b₃} (indigó). Minden csúcs fedett.",
    finalizedEdges: [
      { from: "a1", to: "b1" },
      { from: "a2", to: "b2" },
      { from: "a3", to: "b3" },
    ],
    finalizedNodes: ["a1", "a2", "a3", "b1", "b2", "b3"],
  },
  {
    explanation:
      "A teljes párosítás nem egyértelmű: a másik átló is jó, M' = {a₁–b₃, a₂–b₁, a₃–b₂}. Ez fontos az élszínezésnél (7. tétel): a párosítást levéve a maradék (d−1)-reguláris marad, és ismételhető.",
    finalizedEdges: [
      { from: "a1", to: "b3" },
      { from: "a2", to: "b1" },
      { from: "a3", to: "b2" },
    ],
    finalizedNodes: ["a1", "a2", "a3", "b1", "b2", "b3"],
  },
];

const regularGraph: GraphSpec = {
  id: "regular-bipartite-perfect-matching",
  title: "Reguláris páros gráf → mindig van teljes párosítás",
  caption:
    "2-reguláris páros gráf ($d = 2$). Reguláris páros gráfban Hall feltétele **automatikusan** teljesül ($d|X| \\le d|N(X)|$), és $|A| = |B|$, ezért **Frobenius** szerint van teljes párosítás (indigó). A teljes párosítás nem egyértelmű — a másik átló is megfelel. Ez a 7. tétel élszínezési bizonyításának alaplépése.",
  nodes: regNodes,
  edges: regEdges,
  steps: regularSteps,
};

export const topic06: Topic = {
  id: "06",
  number: 6,
  title: "Párosítás páros gráfban: javítóút, Kőnig, Hall, Frobenius",
  fullTitle:
    "Párosítások páros gráfban, a javítóutas algoritmus, Kőnig, Hall és Frobenius tételei.",
  status: "ready",

  oralOpening: `A tétel **algoritmikus magja a [[javitout|javítóút]]**. Egy páros gráfban egy párosítást addig javítunk, amíg van olyan alternáló út, amely **szabad $A$-beli csúcsból szabad $B$-beli csúcsba** megy: az út menti párokat átrendezve a párosítás mérete eggyel nő.

A felépítés a következő: először kimondom a [[javitout|javítóút]] és az [[alternalo-ut|alternáló út]] fogalmát, majd a **javítóutas algoritmust** (üres párosításból indulva BFS-sel keresünk javítóutat). A kulcstétel: **ha nincs javítóút, a párosítás már maximális** — sőt a leálláskor kapunk egy ugyanakkora méretű **lefogó ponthalmazt** is.

Ebből egy lépésben adódik **[[konig|Kőnig tétele]]** ($\\nu(G) = \\tau(G)$ páros gráfra), abból **[[hall|Hall tétele]]** ($A$-t lefedő párosítás létezésének feltétele), végül **[[frobenius|Frobenius tétele]]** (teljes párosítás feltétele), és lezárásként a következmény: **$d$-reguláris páros gráfban mindig van teljes párosítás**.`,

  definitions: [
    {
      term: "Párosítás, szabad (fedetlen) csúcs",
      body: "Egy $G = (A, B; E)$ páros gráfban $M \\subseteq E$ [[parositas|párosítás]], ha élei páronként nem osztanak meg csúcsot. Egy csúcs **M-szabad** (M által nem fedett), ha nem illeszkedik rá M-beli él. **A-t lefedő párosítás**: minden A-beli csúcsra illeszkedik M-beli él. **Teljes párosítás**: minden csúcs (A-ban és B-ben is) fedett.",
    },
    {
      term: "Javítóút",
      body: "Egy $P$ út [[javitout|javítóút]] az M párosításra nézve, ha: **(1)** M-szabad A-beli csúcsból indul; **(2)** M-szabad B-beli csúcsban végződik; **(3)** P minden páros sorszámú éle (2., 4., …) M-beli. Mivel P egyik vége A-ban, másik B-ben van, P **páratlan hosszú**, így eggyel több nem-M éle van, mint M-beli.",
    },
    {
      term: "Alternáló út",
      body: "Egy $P$ út [[alternalo-ut|alternáló út]], ha teljesül rá a javítóút (1) és (3) feltétele — szabad A-beli csúcsból indul, és minden második éle M-beli —, de a (2) **nem feltétlenül** (nem muszáj szabad B-beli csúcsban végződnie). Minden javítóút alternáló út, de nem fordítva.",
    },
    {
      term: "Szomszédság, $N(X)$",
      body: "Egy $X \\subseteq A$ halmaz [[szomszedsag|szomszédsága]] $N(X) \\subseteq B$ azoknak a B-beli csúcsoknak a halmaza, amelyeknek van X-ben szomszédja. Hall feltétele ezzel: minden $X \\subseteq A$-ra $|N(X)| \\ge |X|$.",
      formula: "N(X) = \\{\\, b \\in B : \\exists\\, a \\in X,\\ \\{a,b\\} \\in E \\,\\}",
    },
    {
      term: "Javítóutas algoritmus",
      body: "Maximum párosítást keres páros gráfban. **(1)** $M \\leftarrow \\emptyset$. **(2)** Keress javítóutat M-re nézve (módosított BFS: az összes szabad A-beli csúcsból egyszerre indul, A→B csak nem-M élen, B→A csak M-élen). **(3)** Ha nincs, állj meg. **(4)** Különben az út mentén cserélj: $M \\leftarrow M \\,\\triangle\\, \\{P \\text{ élei}\\}$ (páros sorszámúak ki, páratlanok be), és |M| eggyel nő. Lépésszáma polinomiális: legfeljebb $\\min(|A|,|B|)$ javítás, mindegyik egy $O(n+m)$ BFS.",
      formula: "M' = \\bigl(M \\setminus \\{P \\text{ páros élei}\\}\\bigr) \\cup \\{P \\text{ páratlan élei}\\},\\quad |M'| = |M| + 1",
    },
  ],

  theorems: [
    {
      name: "A javítóutas algoritmus helyessége (Kőnig, 1931)",
      statement:
        "Ha a $G = (A,B;E)$ páros gráf M párosítására nézve nincs javítóút, akkor M maximum méretű párosítás. Sőt, ekkor létezik $|M|$ méretű lefogó ponthalmaz is.",
      intuition:
        "Ez a tétel az egész felépítés motorja: nemcsak azt mondja meg, mikor álljunk meg, hanem a leálláskor egy egyenlő méretű lefogó ponthalmazt (tanút) is ad. Ezért $\\nu \\le |X| = |M| \\le \\nu$, vagyis M valóban maximális, és egyúttal Kőnig egyenlősége is kijön.",
      proofSketch: [
        "**Alternáló elérhetőség (7.16. Lemma).** Tegyük fel, nincs javítóút. Jelölje $A_1, B_1$ a szabad A-, illetve B-beli csúcsokat; $B_2$ azokat a fedett B-csúcsokat, amelyekbe vezet alternáló út, $B_3$ a többi fedett B-csúcsot; $A_2, A_3$ a $B_2, B_3$ M-szerinti párjait.",
        "A lemma állítása: **nincs él $A_1 \\cup A_2$ és $B_1 \\cup B_3$ között.** (Ha lenne, vagy közvetlen javítóutat, vagy egy $B_3$-ba vezető alternáló utat kapnánk — mindkettő ellentmondás.)",
        "**A tanú (7.17. Tétel).** Legyen $X = A_3 \\cup B_2$. Ez lefogó ponthalmaz: bármely $e = \\{a,b\\}$ élre ha $a \\in A_3$, akkor $a \\in X$ fogja le; ha $a \\in A_1 \\cup A_2$, a lemma miatt $b \\in B_2 \\subseteq X$.",
        "X minden M-élnek pontosan egy végpontját tartalmazza, ezért $|X| = |M|$. Így $\\nu(G) \\ge |M| = |X| \\ge \\tau(G) \\ge \\nu(G)$, tehát végig egyenlőség: M maximális.",
      ],
    },
    {
      name: "Kőnig tétele",
      statement:
        "Minden $G$ páros gráfra $\\nu(G) = \\tau(G)$: a maximum párosítás mérete egyenlő a minimum lefogó ponthalmaz méretével.",
      formula: "\\nu(G) = \\tau(G) \\qquad (G \\text{ páros})",
      intuition:
        "Általános gráfban csak $\\nu \\le \\tau$ igaz (háromszög: $1 < 2$). Páros gráfban viszont a javítóutas algoritmus leállásakor talált $|M|$ méretű lefogó ponthalmaz pontosan az egyenlőség tanúja. Vigyázz: ez csak páros gráfokra igaz általánosan!",
      proofSketch: [
        "A 7.17. Tétel bizonyításában minden páros gráfra láttuk: $|M| \\le \\nu(G) \\le \\tau(G) \\le |X| = |M|$.",
        "A láncban végig egyenlőségnek kell állnia, ezért $\\nu(G) = \\tau(G)$.",
      ],
    },
    {
      name: "Hall tétele (1935)",
      statement:
        "A $G = (A,B;E)$ páros gráfban akkor és csak akkor létezik A-t lefedő párosítás, ha minden $X \\subseteq A$ részhalmazra $|N(X)| \\ge |X|$ (a Hall-feltétel).",
      formula: "\\exists\\ A\\text{-t lefedő párosítás} \\iff \\forall X \\subseteq A:\\ |N(X)| \\ge |X|",
      intuition:
        "Ha X minden eleméhez külön párt akarunk, akkor legalább |X| szomszéd kell B-ben — ezért a feltétel szükséges. Az elégségesség a javítóutas algoritmusból jön: ha leállásakor A nem lenne lefedve, épp az $X = A_1 \\cup A_2$ halmaz sértené a feltételt.",
      proofSketch: [
        "**Szükségesség.** Ha M lefedi A-t, akkor X csúcsainak M-szerinti párjai páronként különböző N(X)-beli csúcsok, így $|N(X)| \\ge |X|$.",
        "**Elégségesség.** Futtassuk a javítóutas algoritmust. Indirekt: ha a leálláskor M nem fedi le A-t, akkor $A_1 \\ne \\emptyset$, és a 7.16. Lemma miatt $N(A_1 \\cup A_2) = B_2$.",
        "Mivel $|A_2| = |B_2|$ (M párba állítja őket) és $A_1 \\ne \\emptyset$, ezért $|A_1 \\cup A_2| > |B_2| = |N(A_1 \\cup A_2)|$ — az $X = A_1 \\cup A_2$ sérti a Hall-feltételt. Ellentmondás.",
      ],
    },
    {
      name: "Frobenius tétele",
      statement:
        "A $G = (A,B;E)$ páros gráfban akkor és csak akkor létezik teljes párosítás, ha $|A| = |B|$ és minden $X \\subseteq A$-ra $|N(X)| \\ge |X|$.",
      formula: "\\exists\\ \\text{teljes párosítás} \\iff |A| = |B| \\ \\text{és}\\ \\forall X \\subseteq A:\\ |N(X)| \\ge |X|",
      intuition:
        "Ez Hall tétele teljes párosításra specializálva. A teljes párosítás = A-t lefedő párosítás, amikor $|A| = |B|$ (ekkor A lefedése automatikusan B-t is lefedi). A $|A| = |B|$ feltétel nélkül csak A-t lefedő párosításról beszélhetnénk.",
      proofSketch: [
        "**Szükségesség.** Teljes párosítás egyben A-t lefedő, így Hall szerint $|N(X)| \\ge |X|$; és nyilván $|A| = |B|$.",
        "**Elégségesség.** A Hall-feltételből (7.22. Tétel) van A-t lefedő M párosítás. Mivel $|A| = |B|$, egy A-t lefedő párosítás B-t is lefedi, tehát teljes.",
      ],
    },
    {
      name: "Következmény: reguláris páros gráf teljes párosítása",
      statement:
        "Ha a $G = (A,B;E)$ páros gráf $d$-reguláris valamely $d \\ge 1$ egészre, akkor G-ben van teljes párosítás.",
      intuition:
        "A reguláris páros gráf önmagában garantálja a Hall-feltételt: az egyenletes fokszám miatt egyik oldal sem tud „túl szűk” lenni. Ezt a 7. tételben az élszínezéshez használjuk: levesszük a teljes párosítást, a maradék $(d-1)$-reguláris, és ismételünk.",
      proofSketch: [
        "Éleket A felől számolva $|E| = d|A|$, B felől $|E| = d|B|$, ezért $|A| = |B|$.",
        "Tetszőleges $X \\subseteq A$-ra X-ből $d|X|$ él indul, ezek mind N(X)-be futnak, és N(X) minden csúcsára legfeljebb $d$ él illeszkedhet, így $d|X| \\le d|N(X)|$, azaz $|X| \\le |N(X)|$.",
        "A Hall-feltétel teljesül és $|A| = |B|$, ezért Frobenius szerint van teljes párosítás.",
      ],
    },
  ],

  graphs: [augmentingGraph, konigGraph, regularGraph],

  pitfalls: [
    {
      text: "A javítóút definíciójában fontos: **szabad A-beli csúcsból szabad B-beli csúcsba** megy, és minden PÁROS sorszámú éle M-beli. Az alternáló út ennél gyengébb — nem kell szabad B-csúcsban végződnie.",
    },
    {
      text: "**Kőnig tétele ($\\nu = \\tau$) csak páros gráfokra igaz általánosan!** Tetszőleges gráfban csak $\\nu \\le \\tau$ áll (pl. háromszög: $\\nu = 1 < 2 = \\tau$).",
    },
    {
      text: "A Hall-feltételt **minden** $X \\subseteq A$ részhalmazra ellenőrizni kell, nem csak egyes csúcsokra. Egyetlen „túl szűk” X (ahol $|N(X)| < |X|$) már kizárja az A-t lefedő párosítást.",
    },
    {
      text: "Frobeniusnál a $|A| = |B|$ feltétel nem hagyható el: enélkül csak **A-t lefedő** párosításról (Hall), nem **teljes** párosításról beszélnénk.",
    },
    {
      text: "A javítóutas algoritmus a leálláskor **egyszerre** ad maximum párosítást ÉS ugyanakkora lefogó ponthalmazt — ez utóbbi a tanú M maximalitására és Kőnig egyenlőségére. A lefogó ponthalmaz $X = A_3 \\cup B_2$.",
    },
  ],

  quiz: [
    {
      id: "06-q1",
      question: "Mi a javítóút pontos definíciója páros gráfban?",
      answer:
        "Olyan P út, amely (1) M-szabad A-beli csúcsból indul, (2) M-szabad B-beli csúcsban végződik, és (3) minden páros sorszámú éle M-beli. Mivel egyik vége A-ban, másik B-ben van, P páratlan hosszú.",
    },
    {
      id: "06-q2",
      question: "Miért nő pontosan eggyel a párosítás mérete egy javítóút mentén?",
      answer:
        "A javítóút páratlan hosszú, ezért eggyel több nem-M éle van, mint M-beli. Ha az út mentén a páros sorszámú (M-beli) éleket kivesszük és a páratlanokat betesszük, akkor párosítás marad (az út végpontjai szabadok voltak), de |M| eggyel nő.",
    },
    {
      id: "06-q3",
      question: "Hogyan keresünk javítóutat BFS-sel?",
      answer:
        "Módosított BFS: egyszerre indítjuk az ÖSSZES M-szabad A-beli csúcsból (ezek távolsága 0). Páros távolságból (A-ban) minden nem-M szomszédra léphetünk, páratlan távolságból (B-ben) csak az M-szerinti páron. Ha elérünk egy M-szabad B-csúcsot, az előző-mutatókon visszaolvasható a javítóút.",
    },
    {
      id: "06-q4",
      question: "Mit állít Kőnig tétele, és mire kell vigyázni?",
      answer:
        "Minden páros gráfra ν(G) = τ(G): a maximum párosítás mérete egyenlő a minimum lefogó ponthalmaz méretével. Vigyázni kell: ez csak páros gráfokra igaz általánosan; tetszőleges gráfban csak ν ≤ τ áll (pl. háromszög: 1 < 2).",
    },
    {
      id: "06-q5",
      question: "Mi a Hall-feltétel, és miért szükséges?",
      answer:
        "A-t lefedő párosítás pontosan akkor létezik, ha minden X ⊆ A-ra |N(X)| ≥ |X|. Szükséges, mert ha X minden eleme külön párt kap, akkor a párok páronként különböző N(X)-beli csúcsok, így legalább |X| szomszéd kell B-ben.",
    },
    {
      id: "06-q6",
      question: "Hogyan következik Hall elégségessége a javítóutas algoritmusból?",
      answer:
        "Futtatjuk az algoritmust. Ha leálláskor M nem fedné le A-t, akkor A₁ ≠ ∅, és a 7.16. Lemma miatt N(A₁∪A₂) = B₂. Mivel |A₂| = |B₂| és A₁ ≠ ∅, ezért |A₁∪A₂| > |B₂| = |N(A₁∪A₂)| — az X = A₁∪A₂ sérti a Hall-feltételt. Ellentmondás, tehát M lefedi A-t.",
    },
    {
      id: "06-q7",
      question: "Mi a különbség Hall és Frobenius tétele között?",
      answer:
        "Hall: A-t lefedő párosítás létezésének feltétele (|N(X)| ≥ |X| minden X ⊆ A-ra). Frobenius: TELJES párosítás létezése, ehhez kell még |A| = |B| is. Frobenius = Hall + |A| = |B|, mert ekkor egy A-t lefedő párosítás B-t is lefedi.",
    },
    {
      id: "06-q8",
      question: "Miért van minden d-reguláris (d ≥ 1) páros gráfban teljes párosítás?",
      answer:
        "Éleket számolva |E| = d|A| = d|B|, ezért |A| = |B|. Bármely X ⊆ A-ból d|X| él indul N(X)-be, és N(X) csúcsaira ≤ d él illeszkedhet, így d|X| ≤ d|N(X)|, azaz |X| ≤ |N(X)|. A Hall-feltétel teljesül és |A| = |B|, így Frobenius szerint van teljes párosítás.",
    },
  ],
};
