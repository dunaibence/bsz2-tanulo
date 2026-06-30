import type { Topic, GraphSpec } from "../types";

/* ───────────── Interaktív példa: K3,3 teljes párosításokra bontva ─────────────
 * A K3,3 3-reguláris páros gráf. A lépések előbb a Hall-számolást mutatják,
 * majd három teljes párosításra bontják az éleket. Ez pontosan Kőnig
 * élszínezési tételének reguláris esetét modellezi: minden párosítás egy szín.
 */
const k33Nodes = [
  { id: "a1", label: "a1", x: 14, y: 18 },
  { id: "a2", label: "a2", x: 14, y: 50 },
  { id: "a3", label: "a3", x: 14, y: 82 },
  { id: "b1", label: "b1", x: 86, y: 18 },
  { id: "b2", label: "b2", x: 86, y: 50 },
  { id: "b3", label: "b3", x: 86, y: 82 },
];

const k33Edges = [
  { from: "a1", to: "b1" },
  { from: "a1", to: "b2" },
  { from: "a1", to: "b3" },
  { from: "a2", to: "b1" },
  { from: "a2", to: "b2" },
  { from: "a2", to: "b3" },
  { from: "a3", to: "b1" },
  { from: "a3", to: "b2" },
  { from: "a3", to: "b3" },
];

const matching1 = [
  { from: "a1", to: "b1" },
  { from: "a2", to: "b2" },
  { from: "a3", to: "b3" },
];
const matching2 = [
  { from: "a1", to: "b2" },
  { from: "a2", to: "b3" },
  { from: "a3", to: "b1" },
];
const matching3 = [
  { from: "a1", to: "b3" },
  { from: "a2", to: "b1" },
  { from: "a3", to: "b2" },
];

const k33EdgeColors = {
  "a1->b1": "1",
  "a2->b2": "1",
  "a3->b3": "1",
  "a1->b2": "2",
  "a2->b3": "2",
  "a3->b1": "2",
  "a1->b3": "3",
  "a2->b1": "3",
  "a3->b2": "3",
};

const regularBipartiteGraph: GraphSpec = {
  id: "regular-bipartite-perfect-matchings",
  title: "$K_{3,3}$: teljes párosításokból optimális élszínezés",
  caption:
    "A bal oldal $A=\\{a_1,a_2,a_3\\}$, a jobb oldal $B=\\{b_1,b_2,b_3\\}$. Minden csúcs foka 3, ezért legalább 3 szín kell. A lépések három teljes párosítást adnak: mindegyik párosítás egy színosztály, így $\\chi_e(K_{3,3})=3=\\Delta$.",
  nodes: k33Nodes,
  edges: k33Edges,
  steps: [
    {
      explanation:
        "$K_{3,3}$ páros és 3-reguláris: minden bal oldali csúcs mindhárom jobb oldali csúccsal szomszédos. A maximális fok $\\Delta=3$, ezért élszínezéshez legalább 3 szín kell.",
      frontierNodes: ["a1", "a2", "a3"],
      finalizedNodes: ["b1", "b2", "b3"],
    },
    {
      explanation:
        "Hall-számolás példán: legyen $X=\\{a_1,a_2\\}$. Innen $d|X|=3\\cdot2=6$ él indul, ezek mind $N(X)=\\{b_1,b_2,b_3\\}$ csúcsaiba mennek. Egy jobb oldali csúcs legfeljebb 3 ilyen élt fogad, ezért $|N(X)|\\ge |X|$. Ugyanez működik bármely $X\\subseteq A$-ra.",
      frontierNodes: ["a1", "a2"],
      finalizedNodes: ["b1", "b2", "b3"],
      frontierEdges: [
        { from: "a1", to: "b1" },
        { from: "a1", to: "b2" },
        { from: "a1", to: "b3" },
        { from: "a2", to: "b1" },
        { from: "a2", to: "b2" },
        { from: "a2", to: "b3" },
      ],
    },
    {
      explanation:
        "Frobenius/Hall miatt van teljes párosítás. Az első: $M_1=\\{a_1b_1,a_2b_2,a_3b_3\\}$. Ezek az élek páronként nem találkoznak, tehát kaphatnak közös, 1-es színt.",
      finalizedEdges: matching1,
      edgeValues: {
        "a1->b1": "1",
        "a2->b2": "1",
        "a3->b3": "1",
      },
    },
    {
      explanation:
        "Töröljük $M_1$-et: minden csúcs pontosan egy élt veszít, a maradék 2-reguláris páros gráf. Ezért újra van teljes párosítás: $M_2=\\{a_1b_2,a_2b_3,a_3b_1\\}$, ez kapja a 2-es színt.",
      finalizedEdges: matching1,
      frontierEdges: matching2,
      edgeValues: {
        "a1->b1": "1",
        "a2->b2": "1",
        "a3->b3": "1",
        "a1->b2": "2",
        "a2->b3": "2",
        "a3->b1": "2",
      },
    },
    {
      explanation:
        "A maradék 1-reguláris páros gráf maga is teljes párosítás: $M_3=\\{a_1b_3,a_2b_1,a_3b_2\\}$. Ez kapja a 3-as színt. Minden él színezett, közös végpontú élek külön számot kaptak.",
      finalizedEdges: [...matching1, ...matching2],
      frontierEdges: matching3,
      edgeValues: k33EdgeColors,
    },
    {
      explanation:
        "Kész az optimális élszínezés: 3 szín elég, és 3-nál kevesebb nem elég a 3 fokú csúcsok miatt. Ez a Kőnig-tétel reguláris esetének teljes képe: teljes párosítás, törlés, új teljes párosítás, ismétlés.",
      finalizedEdges: [...matching1, ...matching2, ...matching3],
      edgeValues: k33EdgeColors,
    },
  ],
};

/* ───────────── Statikus ellenpélda: páratlan kör Δ+1 színt kér ───────────── */
const triangleEdgeColoring: GraphSpec = {
  id: "triangle-edge-coloring",
  title: "$K_3$: Vizing felső korlátja éles lehet",
  caption:
    "A háromszögben $\\Delta=2$, mégis $\\chi_e(K_3)=3$. Mindhárom él találkozik a másik kettő valamelyikével, ezért nem lehet két színnel megoldani. Ez egyszerű gráf, tehát Vizing szerint legfeljebb $\\Delta+1=3$ szín kell — itt pontosan ennyi.",
  nodes: [
    { id: "u", x: 50, y: 14 },
    { id: "v", x: 18, y: 78 },
    { id: "w", x: 82, y: 78 },
  ],
  edges: [
    { from: "u", to: "v" },
    { from: "v", to: "w" },
    { from: "w", to: "u" },
  ],
  steps: [
    {
      explanation:
        "Három él, mindegyik szomszédos a másik kettővel, ezért három külön szín kell. Itt $\\Delta=2$, de $\\chi_e=3=\\Delta+1$.",
      finalizedEdges: [
        { from: "u", to: "v" },
        { from: "v", to: "w" },
        { from: "w", to: "u" },
      ],
      edgeValues: {
        "u->v": "1",
        "v->w": "2",
        "w->u": "3",
      },
    },
  ],
};

/* ───────────── Statikus alkalmazás: órarend mint páros gráf élszínezése ───── */
const timetableGraph: GraphSpec = {
  id: "timetable-edge-coloring",
  title: "Órarend-modell: élszínezés = idősávok kiosztása",
  caption:
    "Bal oldalon osztályok ($O_1,O_2,O_3$), jobb oldalon tanárok ($T_1,T_2,T_3$). Egy él egy megtartandó óra. Az azonos számmal jelölt élek egy idősávba tehetők, mert nem találkoznak közös osztálynál vagy tanárnál. A gráf 2-reguláris páros, ezért $\\chi_e=\\Delta=2$: két idősáv elég.",
  nodes: [
    { id: "o1", label: "O1", x: 14, y: 20 },
    { id: "o2", label: "O2", x: 14, y: 50 },
    { id: "o3", label: "O3", x: 14, y: 80 },
    { id: "t1", label: "T1", x: 86, y: 20 },
    { id: "t2", label: "T2", x: 86, y: 50 },
    { id: "t3", label: "T3", x: 86, y: 80 },
  ],
  edges: [
    { from: "o1", to: "t1" },
    { from: "o1", to: "t2" },
    { from: "o2", to: "t1" },
    { from: "o2", to: "t3" },
    { from: "o3", to: "t2" },
    { from: "o3", to: "t3" },
  ],
  steps: [
    {
      explanation:
        "Az 1-es idősáv élei párosítást alkotnak (nincs közös végpontjuk), és a 2-es idősáv élei is párosítást alkotnak. Minden csúcs foka 2, ezért legalább 2 idősáv kell; a rajz megadja, hogy 2 elég is.",
      finalizedEdges: [
        { from: "o1", to: "t1" },
        { from: "o2", to: "t3" },
        { from: "o3", to: "t2" },
      ],
      frontierEdges: [
        { from: "o1", to: "t2" },
        { from: "o2", to: "t1" },
        { from: "o3", to: "t3" },
      ],
      edgeValues: {
        "o1->t1": "1",
        "o2->t3": "1",
        "o3->t2": "1",
        "o1->t2": "2",
        "o2->t1": "2",
        "o3->t3": "2",
      },
    },
  ],
};

export const topic07: Topic = {
  id: "07",
  number: 7,
  title: "Reguláris páros gráfok és élszínezés",
  fullTitle:
    "Teljes párosítás létezése reguláris páros gráfban. Gráfok élszínezése, $\\chi_e(G)$ fogalma és viszonya $\\Delta(G)$-hez. Vizing-tétel (biz. nélkül), Kőnig tétele a páros gráfok élkromatikus számáról.",
  status: "ready",

  oralOpening: `A tétel két nagy gondolatot köt össze. Először a 6. tételből ismert Hall/Frobenius eszközt használjuk: **minden $d\\ge1$ reguláris páros gráfban van teljes párosítás**. A bizonyítás tiszta élszámolás: $|E|=d|A|=d|B|$, majd minden $X\\subseteq A$ halmazra $d|X|\\le d|N(X)|$.

Utána jön az **élszínezés**: közös végpontú élek nem kaphatnak azonos színt. Ezért egy jó élszínezés ugyanaz, mint az élhalmaz **párosításokra bontása**. A maximális fok azonnali alsó korlát: $\\Delta(G)\\le \\chi_e(G)$.

Általános egyszerű gráfokra **[[vizing|Vizing tétele]]** azt mondja, hogy elég $\\Delta+1$ szín, vagyis csak két eset lehet: $\\Delta$ vagy $\\Delta+1$. Páros gráfokra viszont **[[konig-elszinezes|Kőnig élszínezési tétele]]** pontos választ ad: $\\chi_e(G)=\\Delta(G)$. A bizonyítás kulcsa: reguláris páros gráfban teljes párosítást találunk, kiszínezzük, töröljük, és ezt ismételjük.` ,

  definitions: [
    {
      term: "$d$-reguláris páros gráf és teljes párosítás",
      body: [
        { kind: "text", value: "A " },
        { kind: "math", value: "G=(A,B;E)" },
        { kind: "text", value: " páros gráf " },
        { kind: "math", value: "d" },
        { kind: "text", value: "-reguláris, ha minden csúcsa foka pontosan " },
        { kind: "math", value: "d" },
        { kind: "text", value: ". Egy [[parositas|párosítás]] teljes, ha minden csúcsot fed, azaz minden csúcsra illeszkedik pontosan egy párosításbeli él." },
      ],
      formula: "d(v)=d \\quad (\\forall v\\in A\\cup B)",
    },
    {
      term: "Élszínezés",
      body:
        "A [[elszinezes|k-élszínezés]] során G minden élének adunk egyet k megengedett szín közül úgy, hogy bármely két szomszédos, azaz közös végpontú él különböző színű legyen. Nem csúcsokat, hanem ÉLEKET színezünk.",
      formula: "e\\cap f\\ne\\varnothing \\;\\Longrightarrow\\; \\operatorname{szin}(e)\\ne \\operatorname{szin}(f)",
    },
    {
      term: "Élkromatikus szám, $\\chi_e(G)$",
      body:
        "A [[elkromatikus-szam|$\\chi_e(G)$]] az a legkisebb k, amelyre G k színnel élszínezhető. Ha például egy gráf élei 4 színnel már jól színezhetők, de 3-mal nem, akkor $\\chi_e(G)=4$.",
      formula: "\\chi_e(G)=\\min\\{k: G\\text{ k színnel élszínezhető}\\}",
    },
    {
      term: "$\\Delta(G)$ és színosztályok",
      body:
        "$\\Delta(G)$ a legnagyobb fokszám G-ben. Egy élszínezésben az azonos színű élek mindig [[parositas|párosítást]] alkotnak, mert közös végpontú élek nem lehetnek azonos színűek. Fordítva: ha $E(G)$ felbontható k párosításra, akkor G k színnel élszínezhető.",
      formula: "\\Delta(G)=\\max_{v\\in V(G)} d(v)",
    },
  ],

  theorems: [
    {
      name: "Teljes párosítás reguláris páros gráfban",
      statement: [
        { kind: "text", value: "Ha " },
        { kind: "math", value: "G=(A,B;E)" },
        { kind: "text", value: " páros gráf " },
        { kind: "math", value: "d" },
        { kind: "text", value: "-reguláris és " },
        { kind: "math", value: "d\\ge1" },
        { kind: "text", value: ", akkor G-ben létezik teljes párosítás." },
      ],
      intuition:
        "Ha minden bal és jobb oldali csúcs pontosan ugyanannyi kapcsolatot kap, akkor a gráf annyira kiegyensúlyozott, hogy ki lehet választani egy teljes „egy az egyhez” párosítást. Órarend-nyelven: ha minden osztály és tanár terhelése azonos d, akkor legalább egy olyan idősáv kiválasztható, amelyben mindenki pontosan egyszer szerepel.",
      proofSketch: [
        [
          { kind: "text", value: "Számoljuk meg az éleket két oldalról. Minden élnek pontosan egy A-beli és egy B-beli vége van, ezért " },
          { kind: "math", value: "|E|=d|A|" },
          { kind: "text", value: " és " },
          { kind: "math", value: "|E|=d|B|" },
          { kind: "text", value: ". Mivel " },
          { kind: "math", value: "d\\ge1" },
          { kind: "text", value: ", kapjuk: " },
          { kind: "math", value: "|A|=|B|" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "text", value: "Legyen " },
          { kind: "math", value: "X\\subseteq A" },
          { kind: "text", value: " tetszőleges, és jelölje " },
          { kind: "math", value: "E_X" },
          { kind: "text", value: " az X-ből induló éleket. X minden csúcsának foka d, ezért " },
          { kind: "math", value: "|E_X|=d|X|" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "text", value: "Ezek az élek csak " },
          { kind: "math", value: "N(X)" },
          { kind: "text", value: " csúcsaiba mehetnek, és egy " },
          { kind: "math", value: "N(X)" },
          { kind: "text", value: "-beli csúcsra legfeljebb d ilyen él illeszkedhet. Ezért " },
          { kind: "math", value: "d|X|=|E_X|\\le d|N(X)|" },
          { kind: "text", value: ", tehát " },
          { kind: "math", value: "|X|\\le |N(X)|" },
          { kind: "text", value: "." },
        ],
        "Frobenius tétele szerint a |A|=|B| feltétel és a Hall-feltétel együtt teljes párosítást ad.",
      ],
    },
    {
      name: "Az alap alsó korlát: $\\Delta(G)\\le \\chi_e(G)$",
      statement:
        "Minden hurokélmentes G gráfra $\\Delta(G)\\le \\chi_e(G)$. Ezen felül egy jó élszínezés színosztályai párosítások, tehát az élszínezés felfogható az élhalmaz párosításokra bontásaként.",
      formula: "\\Delta(G)\\le \\chi_e(G)",
      intuition:
        "Nézz egy legnagyobb fokú csúcsot. Az arra illeszkedő összes él találkozik ebben a csúcsban, ezért egyik kettő sem kaphat azonos színt. Ha ott Δ él fut össze, akkor már helyben Δ külön színre van szükség.",
      proofSketch: [
        [
          { kind: "text", value: "Legyen " },
          { kind: "math", value: "v" },
          { kind: "text", value: " olyan csúcs, amelynek foka " },
          { kind: "math", value: "\\Delta(G)" },
          { kind: "text", value: ". A v-re illeszkedő " },
          { kind: "math", value: "\\Delta(G)" },
          { kind: "text", value: " él páronként szomszédos, mert mind közös végpontúak." },
        ],
        [
          { kind: "text", value: "Szomszédos élek külön színt igényelnek, ezért bármely élszínezés legalább " },
          { kind: "math", value: "\\Delta(G)" },
          { kind: "text", value: " színt használ. Vagyis " },
          { kind: "math", value: "\\Delta(G)\\le\\chi_e(G)" },
          { kind: "text", value: "." },
        ],
        "Azonos színű élek nem oszthatnak meg csúcsot, tehát párosítást alkotnak. Ha pedig az élhalmazt k párosításra bontjuk, mindegyik párosítás kaphat egy-egy színt.",
      ],
    },
    {
      name: "Vizing tétele (bizonyítás nélkül)",
      statement:
        "Minden egyszerű gráfra $\\chi_e(G)\\le \\Delta(G)+1$. Az alsó korláttal együtt egyszerű gráfban csak két lehetőség van: $\\chi_e(G)=\\Delta(G)$ vagy $\\chi_e(G)=\\Delta(G)+1$.",
      formula: "\\Delta(G)\\le \\chi_e(G)\\le \\Delta(G)+1 \\quad (G\\text{ egyszerű})",
      intuition:
        "Élszínezésben az általános egyszerű gráfok sem tudnak nagyon elszállni: legfeljebb egy színnel kérnek többet a maximális foknál. A háromszög megmutatja, hogy a +1 néha tényleg kell: $\\Delta=2$, de $\\chi_e=3$.",
      proofSketch: [
        "A tételsor szerint Vizing tételét bizonyítás nélkül kell tudni.",
        "Fontos kiegészítés: a tétel itt egyszerű gráfokra szól. Párhuzamos élekkel rendelkező multigráfokra az $\\Delta+1$ felső korlát ebben a formában nem igaz általában.",
      ],
    },
    {
      name: "Kőnig élszínezési tétele páros gráfokra",
      statement:
        "Minden páros gráfra, akár párhuzamos élekkel is, $\\chi_e(G)=\\Delta(G)$. Vagyis páros gráfban a triviális alsó korlát mindig elég.",
      formula: "G\\text{ páros } \\Longrightarrow \\chi_e(G)=\\Delta(G)",
      intuition:
        "Páros gráfban nincsenek páratlan körök, ezért az élszínezés szépen párosításokra bontható. A reguláris esetben minden szín egy teljes párosítás. Nem reguláris esetben előbb kiegészítjük regulárissá, kiszínezzük, majd az eredeti éleket megtartjuk.",
      proofSketch: [
        [
          { kind: "text", value: "Legyen " },
          { kind: "math", value: "d=\\Delta(G)" },
          { kind: "text", value: ". Az alsó korlát már megvan: " },
          { kind: "math", value: "\\chi_e(G)\\ge d" },
          { kind: "text", value: ". Elég megmutatni, hogy d szín is elég." },
        ],
        [
          { kind: "text", value: "Ha G d-reguláris és " },
          { kind: "math", value: "d\\ge1" },
          { kind: "text", value: ", akkor az első tétel szerint van teljes párosítás " },
          { kind: "math", value: "M_1" },
          { kind: "text", value: ". Színezzük 1-es színnel, majd töröljük. A maradék " },
          { kind: "math", value: "(d-1)" },
          { kind: "text", value: "-reguláris, mert minden csúcs pontosan egy élt veszített." },
        ],
        [
          { kind: "text", value: "Ismételjük: kapunk " },
          { kind: "math", value: "M_1,M_2,\\dots,M_d" },
          { kind: "text", value: " teljes párosításokat, amelyek lefedik az összes élt. Mindegyik párosítás kap egy új színt, így d szín elég." },
        ],
        "Ha G nem reguláris, akkor új csúcsokkal és élekkel kiegészítjük d-reguláris páros gráffá (párhuzamos élek megengedettek). A kiegészített gráfot d színnel színezzük, majd az eredeti G élein ezt a színezést megszorítjuk. Így G is d színnel élszínezett.",
        "Az alsó és felső korlát együtt: $\\chi_e(G)=d=\\Delta(G)$.",
      ],
    },
  ],

  graphs: [regularBipartiteGraph, triangleEdgeColoring, timetableGraph],

  pitfalls: [
    {
      text: "Ne keverd a csúcsszínezést és az élszínezést: $\\chi(G)$ csúcsokra, $\\chi_e(G)$ élekre vonatkozik. Itt közös végpontú ÉLEK nem kaphatnak azonos színt.",
    },
    {
      text: "$\\Delta(G)$ nem felső korlát, hanem alsó korlát: egy maximális fokú csúcsnál már helyben $\\Delta$ külön szín kell. Páros gráfokra Kőnig bizonyítja, hogy ez az alsó korlát elég is.",
    },
    {
      text: "Vizing tétele ebben a formában egyszerű gráfokra szól. Ha párhuzamos élek vannak, nem mondhatod automatikusan, hogy $\\chi_e\\le\\Delta+1$.",
    },
    {
      text: "Kőnig neve kétszer szerepel: a 6. tételben $\\nu=\\tau$ páros gráfokra; itt pedig $\\chi_e=\\Delta$ páros gráfok élszínezésére. Más állítás, más bizonyítási cél.",
    },
    {
      text: "A reguláris páros gráf teljes párosításának bizonyításában Hall feltételét minden $X\\subseteq A$ halmazra kell igazolni, nem csak egyes csúcsokra.",
    },
    {
      text: "Kőnig élszínezési bizonyításában azért marad reguláris a törlés után a gráf, mert teljes párosítást törlünk: minden csúcs pontosan egy illeszkedő élt veszít.",
    },
  ],

  quiz: [
    {
      id: "07-q1",
      question: "Mi a 7. tétel szóbeli felépítésének ajánlott sorrendje?",
      answer:
        "Először: teljes párosítás reguláris páros gráfban (Hall/Frobenius, élszámolás). Másodszor: élszínezés és $\\chi_e(G)$ definíciója. Harmadszor: $\\Delta(G)\\le\\chi_e(G)$. Negyedszer: Vizing tétel biz. nélkül. Végül: Kőnig élszínezési tétele páros gráfokra és bizonyítása teljes párosítások törlésével.",
    },
    {
      id: "07-q2",
      question: "Bizonyítsd, hogy d-reguláris páros gráfban (d≥1) van teljes párosítás.",
      answer:
        "Legyen G=(A,B;E) d-reguláris. Élszámolás: |E|=d|A| és |E|=d|B|, ezért |A|=|B|. Tetszőleges X⊆A esetén X-ből d|X| él indul N(X)-be. N(X) minden csúcsa legfeljebb d ilyen élt fogadhat, ezért d|X|≤d|N(X)|, tehát |X|≤|N(X)|. Hall/Frobenius feltételei teljesülnek, így van teljes párosítás.",
    },
    {
      id: "07-q3",
      question: "Mi az élszínezés és mit jelent $\\chi_e(G)$?",
      answer:
        "k-élszínezés: G éleit k színnel színezzük úgy, hogy közös végpontú élek különböző színt kapjanak. $\\chi_e(G)$ az ehhez szükséges színek minimuma, vagyis az élkromatikus szám.",
    },
    {
      id: "07-q4",
      question: "Miért igaz, hogy $\\Delta(G)\\le\\chi_e(G)$?",
      answer:
        "Vegyünk egy $\\Delta(G)$ fokú csúcsot. Az arra illeszkedő $\\Delta(G)$ darab él páronként szomszédos, mert mind közös csúcsban találkoznak. Ezért mind különböző színt igényelnek. Így bármely élszínezés legalább $\\Delta(G)$ színt használ.",
    },
    {
      id: "07-q5",
      question: "Miért ugyanaz egy élszínezés, mint az élhalmaz párosításokra bontása?",
      answer:
        "Egy színosztályban az azonos színű élek nem oszthatnak meg csúcsot, tehát párosítást alkotnak. Fordítva, ha E(G)-t k párosításra bontjuk, akkor minden párosítás kaphat egy külön színt, és ez helyes k-élszínezés.",
    },
    {
      id: "07-q6",
      question: "Mit mond Vizing tétele, és mire kell figyelni a kimondásánál?",
      answer:
        "Vizing tétele: minden egyszerű gráfra $\\chi_e(G)\\le\\Delta(G)+1$. Az alsó korláttal együtt egyszerű gráfban $\\chi_e$ csak $\\Delta$ vagy $\\Delta+1$ lehet. Figyelni kell: ebben a formában egyszerű gráfokra szól, bizonyítás nélkül kérik.",
    },
    {
      id: "07-q7",
      question: "Mit mond Kőnig élszínezési tétele páros gráfokra?",
      answer:
        "Minden páros gráfra (akár párhuzamos élekkel is) $\\chi_e(G)=\\Delta(G)$. Tehát páros gráfoknál pontosan annyi szín kell, mint a maximális fokszám.",
    },
    {
      id: "07-q8",
      question: "Hogyan bizonyítjuk Kőnig élszínezési tételét reguláris páros gráfra?",
      answer:
        "Ha G d-reguláris páros gráf, akkor van teljes párosítása M1. Színezzük M1-et 1-es színnel és töröljük. A maradék (d−1)-reguláris páros gráf, ezért újra van teljes párosítás. Ezt ismételve d darab teljes párosításra bontjuk az éleket, mindegyik kap külön színt. Így d=Δ szín elég, az alsó korlát miatt pontosan ennyi kell.",
    },
    {
      id: "07-q9",
      question: "Mi történik Kőnig bizonyításában, ha a páros gráf nem reguláris?",
      answer:
        "Legyen d=Δ(G). Kiegészítjük a gráfot d-reguláris páros gráffá: ha kell, új csúcsokat veszünk fel a kisebb oldalra, majd hiányos fokú A- és B-beli csúcsokat új élekkel kötünk össze (párhuzamos él is lehet). A kiegészített gráfot d színnel színezzük, majd a színezést megszorítjuk az eredeti G éleire.",
    },
    {
      id: "07-q10",
      question: "Mondj két gyors példát: mikor $\\chi_e=\\Delta$, és mikor $\\chi_e=\\Delta+1$?",
      answer:
        "Páros példa: $K_{3,3}$ vagy bármely páros gráf Kőnig tétele miatt $\\chi_e=\\Delta$; $K_{3,3}$-nál ez 3. Nem páros egyszerű példa: háromszög $K_3$, ahol $\\Delta=2$, de mindhárom él külön szín kell, tehát $\\chi_e=3=\\Delta+1$.",
    },
  ],
};
