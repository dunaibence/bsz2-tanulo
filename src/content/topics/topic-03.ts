import type { Topic, GraphSpec } from "../types";

/* ──────────────────────────────────────────────────────────────────────────
 * 1) Hamilton-kör bemutatása — léptethető körbejárás egy hatszög-gráfon.
 *    A külső hatszög a Hamilton-kör; a két húr (A–D, B–E) mutatja, hogy a
 *    gráfban más élek is vannak, mégis pont minden csúcsot egyszer érintünk.
 * ──────────────────────────────────────────────────────────────────────── */
const hamiltonCycleNodes = [
  { id: "A", x: 50, y: 12 },
  { id: "B", x: 84, y: 31 },
  { id: "C", x: 84, y: 69 },
  { id: "D", x: 50, y: 88 },
  { id: "E", x: 16, y: 69 },
  { id: "F", x: 16, y: 31 },
];
const hamiltonCycleEdges = [
  { from: "A", to: "B" },
  { from: "B", to: "C" },
  { from: "C", to: "D" },
  { from: "D", to: "E" },
  { from: "E", to: "F" },
  { from: "F", to: "A" },
  { from: "A", to: "D" },
  { from: "B", to: "E" },
];

// A Hamilton-kör élei sorban (irányítás csak a számozáshoz).
const hcWalk = [
  { from: "A", to: "B" },
  { from: "B", to: "C" },
  { from: "C", to: "D" },
  { from: "D", to: "E" },
  { from: "E", to: "F" },
  { from: "F", to: "A" },
];

const hamiltonCycleGraph: GraphSpec = {
  id: "hamilton-cycle",
  title: "Hamilton-kör keresése",
  caption:
    "A vastag indigo élek alkotják a Hamilton-kört: minden csúcson **pontosan egyszer** halad át, és visszaér a kiindulóponthoz. A két átlós húr nem kell a körhöz — a Hamilton-kör csak a csúcsokat akarja érinteni, nem az összes élt.",
  nodes: hamiltonCycleNodes,
  edges: hamiltonCycleEdges,
  steps: [
    {
      explanation:
        "6 csúcsú gráf. Keresünk egy Hamilton-kört: olyan zárt bejárást, amely minden csúcsot pontosan egyszer érint. Indulunk az A csúcsból.",
      finalizedNodes: ["A"],
    },
    ...hcWalk.map((e, i) => {
      const visited = ["A"];
      for (let j = 0; j <= i; j++) visited.push(hcWalk[j].to);
      const edgeValues: Record<string, string> = {};
      for (let j = 0; j <= i; j++)
        edgeValues[`${hcWalk[j].from}->${hcWalk[j].to}`] = String(j + 1);
      const last = i === hcWalk.length - 1;
      return {
        explanation: last
          ? "Az utolsó él visszavisz A-ba: a kör bezárult. A bejárt élek Hamilton-kört alkotnak — mind a 6 csúcsot egyszer érintettük."
          : `Lépés ${i + 1}: tovább a ${e.from} → ${e.to} élen. Eddig ${
              visited.length
            } különböző csúcsot érintettünk, ismétlés nélkül.`,
        finalizedNodes: Array.from(new Set(visited)),
        finalizedEdges: hcWalk.slice(0, i),
        frontierEdges: [e],
        edgeValues,
      };
    }),
  ],
};

/* ──────────────────────────────────────────────────────────────────────────
 * 2) Szükséges feltétel — komponens-számlálás. Csillag (K_{1,3}, „karom”):
 *    a középső csúcs törlésével 3 komponens keletkezik. k = 1 csúcs törlésekor
 *    Hamilton-körhöz ≤ 1, Hamilton-úthoz ≤ 2 komponens lenne megengedett —
 *    itt 3 keletkezik, tehát SEM Hamilton-kör, SEM Hamilton-út nincs.
 * ──────────────────────────────────────────────────────────────────────── */
const clawNodes = [
  { id: "C", x: 50, y: 50 },
  { id: "A", x: 50, y: 14 },
  { id: "B", x: 86, y: 78 },
  { id: "D", x: 14, y: 78 },
];
const clawEdges = [
  { from: "C", to: "A" },
  { from: "C", to: "B" },
  { from: "C", to: "D" },
];

const necessaryGraph: GraphSpec = {
  id: "hamilton-necessary",
  title: "Szükséges feltétel: csúcstörlés és komponensek",
  caption:
    "A „karom” ($K_{1,3}$) gráf. Egyetlen csúcs (a közepe) törlésével **3** komponens keletkezik. A szükséges feltétel szerint $k=1$ csúcs törlésénél Hamilton-körhöz legfeljebb 1, Hamilton-úthoz legfeljebb 2 komponens lehetne — itt 3 lett, tehát egyik sem létezhet.",
  nodes: clawNodes,
  edges: clawEdges,
  steps: [
    {
      explanation:
        "A gráfnak van egy 3 fokú középső csúcsa (C) és három levele. Vajon van benne Hamilton-kör vagy Hamilton-út?",
    },
    {
      explanation:
        "Próbáljuk a szükséges feltételt: válasszunk ki k = 1 csúcsot törlésre — a középső C-t (borostyán). A Hamilton-kör/-út legfeljebb k, illetve k+1 darabra eshet szét.",
      frontierNodes: ["C"],
    },
    {
      explanation:
        "C törlése után A, B, D három különálló, izolált pont: 3 komponens. Mivel 3 > k+1 = 2, a gráfban se Hamilton-kör, se Hamilton-út nincs. (A feltétel csak a NEMlétet bizonyítja.)",
      finalizedNodes: ["A", "B", "D"],
      nodeValues: { A: "1", B: "2", D: "3" },
    },
  ],
};

/* ──────────────────────────────────────────────────────────────────────────
 * 3) Elégséges feltétel — Dirac. n = 5 csúcsú gráf, minden fok ≥ 3 ≥ n/2,
 *    ezért Dirac szerint van Hamilton-kör; meg is mutatjuk a külső ötszöget.
 * ──────────────────────────────────────────────────────────────────────── */
const diracNodes = [
  { id: "A", x: 50, y: 12 },
  { id: "B", x: 86, y: 40 },
  { id: "C", x: 72, y: 84 },
  { id: "D", x: 28, y: 84 },
  { id: "E", x: 14, y: 40 },
];
const diracEdges = [
  { from: "A", to: "B" },
  { from: "B", to: "C" },
  { from: "C", to: "D" },
  { from: "D", to: "E" },
  { from: "E", to: "A" },
  { from: "A", to: "C" },
  { from: "B", to: "D" },
  { from: "C", to: "E" },
];
const diracWalk = [
  { from: "A", to: "B" },
  { from: "B", to: "C" },
  { from: "C", to: "D" },
  { from: "D", to: "E" },
  { from: "E", to: "A" },
];

const diracGraph: GraphSpec = {
  id: "dirac-ore",
  title: "Elégséges feltétel: Dirac tétele működés közben",
  caption:
    "$n=5$ csúcs, minden fok legalább 3, és $3 \\ge n/2 = 2{,}5$. Dirac tétele garantálja a Hamilton-kört — itt a külső ötszög (vastag indigo) egy ilyen kör.",
  nodes: diracNodes,
  edges: diracEdges,
  steps: [
    {
      explanation:
        "Ellenőrizzük a Dirac-feltételt: n = 5, így n/2 = 2,5. Minden csúcs foka legalább 3 (A,B,D,E foka 3, C foka 4), tehát mind ≥ n/2.",
      nodeValues: { A: "3", B: "3", C: "4", D: "3", E: "3" },
    },
    ...diracWalk.map((e, i) => {
      const visited = ["A"];
      for (let j = 0; j <= i; j++) visited.push(diracWalk[j].to);
      const last = i === diracWalk.length - 1;
      return {
        explanation: last
          ? "A kör bezárult E → A-val: Dirac ígéretének megfelelően találtunk Hamilton-kört. FONTOS: a feltétel csak elégséges — sok Hamilton-körös gráf nem teljesíti (pl. egy hosszú kör)."
          : `A garantált Hamilton-kör felépítése: ${e.from} → ${e.to}.`,
        finalizedNodes: Array.from(new Set(visited)),
        finalizedEdges: diracWalk.slice(0, i),
        frontierEdges: [e],
      };
    }),
  ],
};

/* ──────────────────────────────────────────────────────────────────────────
 * 4) Euler-körséta — Hierholzer-bejárás egy „csokornyakkendő” gráfon
 *    (két háromszög, közös C csúccsal). Minden fok páros → van Euler-körséta.
 *    A számok az élek bejárási sorrendjét mutatják.
 * ──────────────────────────────────────────────────────────────────────── */
const bowtieNodes = [
  { id: "A", x: 14, y: 22 },
  { id: "B", x: 14, y: 78 },
  { id: "C", x: 50, y: 50 },
  { id: "D", x: 86, y: 22 },
  { id: "E", x: 86, y: 78 },
];
const bowtieEdges = [
  { from: "A", to: "B" },
  { from: "B", to: "C" },
  { from: "C", to: "A" },
  { from: "C", to: "D" },
  { from: "D", to: "E" },
  { from: "E", to: "C" },
];
// Euler-körséta A-ból: A-B, B-C, C-D, D-E, E-C, C-A.
const eulerCircuitWalk = [
  { from: "A", to: "B" },
  { from: "B", to: "C" },
  { from: "C", to: "D" },
  { from: "D", to: "E" },
  { from: "E", to: "C" },
  { from: "C", to: "A" },
];

const eulerCircuitGraph: GraphSpec = {
  id: "euler-circuit",
  title: "Euler-körséta (Hierholzer), minden fok páros",
  caption:
    "Két háromszög egy közös C csúccsal. Minden csúcs foka páros (A,B,D,E foka 2, C foka 4), ezért van Euler-körséta: minden **élt** pontosan egyszer járunk be, és a kiindulóponthoz érünk vissza. A számok a bejárási sorrendet jelölik.",
  nodes: bowtieNodes,
  edges: bowtieEdges,
  steps: [
    {
      explanation:
        "Euler-körsétát keresünk: minden élt pontosan egyszer akarunk bejárni, zárt sétaként. Feltétel teljesül: minden fok páros. Indulás A-ból.",
      finalizedNodes: ["A"],
      nodeValues: { A: "2", B: "2", C: "4", D: "2", E: "2" },
    },
    ...eulerCircuitWalk.map((e, i) => {
      const edgeValues: Record<string, string> = {};
      for (let j = 0; j <= i; j++)
        edgeValues[`${eulerCircuitWalk[j].from}->${eulerCircuitWalk[j].to}`] =
          String(j + 1);
      const visited = ["A"];
      for (let j = 0; j <= i; j++) visited.push(eulerCircuitWalk[j].to);
      const last = i === eulerCircuitWalk.length - 1;
      const atCenterFirst = e.from === "C" && e.to === "D";
      return {
        explanation: last
          ? "6. él: C → A. Mind a 6 élt pontosan egyszer bejártuk, és visszaértünk A-ba: ez Euler-körséta. A C-n kétszer haladtunk át — ezért kell C-nek páros foka."
          : atCenterFirst
            ? "3. él: a középső C csúcsnál a bal háromszöget bejártuk, most átlépünk a jobb háromszögbe (C → D). C minden áthaladása párban fogyaszt éleket — ezért páros a foka."
            : `${i + 1}. él: ${e.from} → ${e.to}. Sosem akadunk el máshol, csak a kiindulócsúcsban (páros fokok miatt).`,
        finalizedNodes: Array.from(new Set(visited)),
        finalizedEdges: eulerCircuitWalk.slice(0, i),
        frontierEdges: [e],
        edgeValues,
      };
    }),
  ],
};

/* ──────────────────────────────────────────────────────────────────────────
 * 5) Euler-séta (nem zárt) — pontosan két páratlan fokú csúcs.
 *    A klasszikus „boríték/ház” ábra, amit egy vonallal kell lerajzolni.
 *    A és B páratlan (fok 3); a séta A-ból indul és B-ben végződik.
 * ──────────────────────────────────────────────────────────────────────── */
const envelopeNodes = [
  { id: "A", x: 16, y: 84 }, // bal alsó
  { id: "B", x: 84, y: 84 }, // jobb alsó
  { id: "C", x: 84, y: 44 }, // jobb felső
  { id: "D", x: 16, y: 44 }, // bal felső
  { id: "E", x: 50, y: 12 }, // tető
];
const envelopeEdges = [
  { from: "A", to: "B" }, // alsó él
  { from: "D", to: "A" }, // bal oldal
  { from: "B", to: "C" }, // jobb oldal
  { from: "D", to: "C" }, // felső él (négyzet teteje)
  { from: "D", to: "E" }, // tető bal
  { from: "C", to: "E" }, // tető jobb
  { from: "A", to: "C" }, // átló
  { from: "B", to: "D" }, // átló
];
// Euler-séta A→B: A-D, D-E, E-C, C-D, D-B, B-C, C-A, A-B.
const eulerTrailWalk = [
  { from: "A", to: "D" },
  { from: "D", to: "E" },
  { from: "E", to: "C" },
  { from: "C", to: "D" },
  { from: "D", to: "B" },
  { from: "B", to: "C" },
  { from: "C", to: "A" },
  { from: "A", to: "B" },
];

const eulerTrailGraph: GraphSpec = {
  id: "euler-trail",
  title: "Euler-séta: a „boríték” egy vonallal",
  caption:
    "A klasszikus boríték-ábra. Pontosan **két** páratlan fokú csúcs van: A és B (fok 3). Ezért NINCS Euler-körséta, de VAN Euler-séta — és az pont a két páratlan csúcs között fut (A-ból B-be). A számok az élek bejárási sorrendjét adják.",
  nodes: envelopeNodes,
  edges: envelopeEdges,
  steps: [
    {
      explanation:
        "Fokszámok: A és B páratlan (3), C és D páros (4), E páros (2). Két páratlan csúcs → Euler-séta létezik, körséta nem. A sétának az egyik páratlan csúcsból kell indulnia: legyen A.",
      finalizedNodes: ["A", "B"],
      nodeValues: { A: "3", B: "3", C: "4", D: "4", E: "2" },
    },
    ...eulerTrailWalk.map((e, i) => {
      const edgeValues: Record<string, string> = {};
      for (let j = 0; j <= i; j++)
        edgeValues[`${eulerTrailWalk[j].from}->${eulerTrailWalk[j].to}`] =
          String(j + 1);
      const visited = ["A"];
      for (let j = 0; j <= i; j++) visited.push(eulerTrailWalk[j].to);
      const last = i === eulerTrailWalk.length - 1;
      return {
        explanation: last
          ? "8. él: A → B. Mind a 8 élt pontosan egyszer jártuk be, és a másik páratlan csúcsban (B) álltunk meg: ez Euler-séta. Megfigyelés: a két végpont épp a két páratlan fokú csúcs."
          : `${i + 1}. él: ${e.from} → ${e.to}. Egy páratlan csúcsból indulva mindig a másik páratlanban tudunk csak elakadni.`,
        finalizedNodes: Array.from(new Set(visited)),
        finalizedEdges: eulerTrailWalk.slice(0, i),
        frontierEdges: [e],
        edgeValues,
      };
    }),
  ],
};

export const topic03: Topic = {
  id: "03",
  number: 3,
  title: "Hamilton- és Euler-utak, -körök",
  fullTitle:
    "Hamilton-körök és -utak. Szükséges feltétel Hamilton-kör/-út létezésére. Elégséges feltételek: Dirac és Ore tétele. Euler-séták és -körséták, ezek létezésének szükséges és elégséges feltétele.",
  status: "ready",

  oralOpening: `A felelet kulcsa, hogy **két külön világot** különítek el. A **Hamilton**-fogalmak a **csúcsokról** szólnak: minden csúcsot pontosan egyszer akarunk érinteni. Az **Euler**-fogalmak az **élekről**: minden élt pontosan egyszer akarunk bejárni.

A Hamilton-oldalon először a **definíciók** (kör és út), majd egy **szükséges feltétel** (csúcstörlés és komponensek), végül két **elégséges feltétel**: **Dirac** és **Ore** tétele. Hangsúlyozom, hogy ezek a feltételek csak elégségesek, és Hamilton-körre nem ismert jól kezelhető szükséges és elégséges feltétel.

Az Euler-oldalon a tétel **teljes karakterizációt** ad: a fokszámok paritása dönt. Ezt **Euler tétele** mondja ki, a bizonyítás konstruktív része pedig **Hierholzer algoritmusa**.`,

  definitions: [
    {
      term: "Hamilton-kör",
      body: [
        { kind: "text", value: "A G gráf egy " },
        { kind: "math", value: "C" },
        { kind: "text", value: " köre " },
        { kind: "text", value: "Hamilton-kör, ha G " },
        { kind: "text", value: "minden csúcsát pontosan egyszer tartalmazza." },
      ],
    },
    {
      term: "Hamilton-út",
      body: [
        { kind: "text", value: "A G gráf egy " },
        { kind: "math", value: "P" },
        { kind: "text", value: " útja Hamilton-út, ha G minden csúcsát pontosan egyszer tartalmazza. Kapcsolat: egy Hamilton-körből bármely él elhagyásával Hamilton-utat kapunk, de fordítva nem mindig." },
      ],
    },
    {
      term: "Euler-séta",
      body: "A G gráf egy P sétája Euler-séta, ha G minden élét tartalmazza. Mivel sétában az élek nem ismétlődnek, ez azt jelenti: minden élt pontosan egyszer jár be.",
    },
    {
      term: "Euler-körséta",
      body: "Olyan Euler-séta, amely körséta is: a kezdő- és a végpontja azonos. (Néhány tankönyv Euler-útnak, illetve Euler-körnek nevezi ezeket, de itt a séta/körséta elnevezést használjuk, mert általában nem utak, illetve nem körök.)",
    },
  ],

  theorems: [
    {
      name: "Szükséges feltétel (csúcstörlés)",
      statement: [
        { kind: "text", value: "Legyen G tetszőleges gráf és " },
        { kind: "math", value: "k \\ge 1" },
        { kind: "text", value: " egész. (i) Ha G-ben van Hamilton-kör, akkor bárhogyan törölve " },
        { kind: "math", value: "k" },
        { kind: "text", value: " csúcsot, a maradék komponenseinek száma legfeljebb " },
        { kind: "math", value: "k" },
        { kind: "text", value: ". (ii) Ha G-ben van Hamilton-út, akkor legfeljebb " },
        { kind: "math", value: "k+1" },
        { kind: "text", value: " komponens marad." },
      ],
      intuition:
        "A feltétel csak NEMlétet bizonyít: ha k csúcs törlésével túl sok komponens keletkezik, akkor nincs Hamilton-kör (vagy -út). Megfordítani nem lehet — pl. a Petersen-gráf teljesíti a feltételt, mégsincs benne Hamilton-kör.",
      proofSketch: [
        [
          { kind: "text", value: "(i) A Hamilton-kör " },
          { kind: "math", value: "C" },
          { kind: "text", value: " minden csúcsot egyszer érint. Ha " },
          { kind: "math", value: "k" },
          { kind: "text", value: " csúcsot törlünk, a kör legfeljebb " },
          { kind: "math", value: "k" },
          { kind: "text", value: " ívre esik szét." },
        ],
        "Egy-egy íven lévő csúcsok a maradék gráfban közös komponensbe tartoznak, ezért a komponensszám legfeljebb k.",
        [
          { kind: "text", value: "(ii) Hasonlóan: egy Hamilton-utat " },
          { kind: "math", value: "k" },
          { kind: "text", value: " csúcs törlése legfeljebb " },
          { kind: "math", value: "k+1" },
          { kind: "text", value: " szakaszra bont, így legfeljebb " },
          { kind: "math", value: "k+1" },
          { kind: "text", value: " komponens lehet." },
        ],
      ],
    },
    {
      name: "Ore tétele (elégséges feltétel)",
      statement: [
        { kind: "text", value: "Legyen G " },
        { kind: "math", value: "n \\ge 3" },
        { kind: "text", value: " csúcsú egyszerű gráf. Ha minden nemszomszédos " },
        { kind: "math", value: "u,v" },
        { kind: "text", value: " csúcspárra " },
        { kind: "math", value: "d(u)+d(v) \\ge n" },
        { kind: "text", value: ", akkor G-ben van Hamilton-kör." },
      ],
      formula: "\\{u,v\\}\\notin E(G) \\implies d(u)+d(v)\\ge n \\;\\Rightarrow\\; \\exists\\text{ Hamilton-kör}",
      intuition:
        "Csak elégséges, nem szükséges: pl. egy hosszú körben (n ≥ 5) van Hamilton-kör, de a fokok mind 2-esek, így a feltétel nem teljesül.",
      proofSketch: [
        [
          { kind: "text", value: "Egy " },
          { kind: "math", value: "\\pi=(v_1,\\dots,v_n)" },
          { kind: "text", value: " csúcs-sorrendre legyen " },
          { kind: "math", value: "e(\\pi)" },
          { kind: "text", value: " a szomszédos egymást követő párok száma (a " },
          { kind: "math", value: "\\{v_n,v_1\\}" },
          { kind: "text", value: " párt is beleértve). Ha " },
          { kind: "math", value: "e(\\pi)=n" },
          { kind: "text", value: ", akkor π egy Hamilton-kör." },
        ],
        [
          { kind: "text", value: "Ha " },
          { kind: "math", value: "e(\\pi)<n" },
          { kind: "text", value: ", feltehető, hogy " },
          { kind: "math", value: "\\{v_n,v_1\\}\\notin E" },
          { kind: "text", value: ". Keresünk egy " },
          { kind: "math", value: "k" },
          { kind: "text", value: " indexet, amire " },
          { kind: "math", value: "\\{v_k,v_n\\}\\in E" },
          { kind: "text", value: " ÉS " },
          { kind: "math", value: "\\{v_1,v_{k+1}\\}\\in E" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "text", value: "Ilyen " },
          { kind: "math", value: "k" },
          { kind: "text", value: " létezik: a " },
          { kind: "math", value: "v_n" },
          { kind: "text", value: " szomszédai (" },
          { kind: "math", value: "d(v_n)" },
          { kind: "text", value: " db) és a " },
          { kind: "math", value: "v_1" },
          { kind: "text", value: " szomszédait π-ben megelőző csúcsok (" },
          { kind: "math", value: "d(v_1)" },
          { kind: "text", value: " db) együtt " },
          { kind: "math", value: "\\ge n" },
          { kind: "text", value: " jelölést adnak " },
          { kind: "math", value: "n-1" },
          { kind: "text", value: " lehetséges csúcson, így van kétszer jelölt." },
        ],
        [
          { kind: "text", value: "A " },
          { kind: "math", value: "v_{k+1}\\dots v_n" },
          { kind: "text", value: " szakaszt megfordítva az új sorrendben két új szomszédos pár keletkezik, így " },
          { kind: "math", value: "e(\\pi)" },
          { kind: "text", value: " szigorúan nő. Legfeljebb " },
          { kind: "math", value: "n" },
          { kind: "text", value: " lépésben " },
          { kind: "math", value: "e(\\pi)=n" },
          { kind: "text", value: ", azaz Hamilton-kört kapunk." },
        ],
      ],
    },
    {
      name: "Dirac tétele (elégséges feltétel)",
      statement: [
        { kind: "text", value: "Ha az " },
        { kind: "math", value: "n \\ge 3" },
        { kind: "text", value: " csúcsú G egyszerű gráfban minden csúcs foka legalább " },
        { kind: "math", value: "n/2" },
        { kind: "text", value: ", akkor G-ben van Hamilton-kör." },
      ],
      formula: "\\forall v:\\; d(v)\\ge \\tfrac{n}{2} \\;\\Rightarrow\\; \\exists\\text{ Hamilton-kör}",
      intuition:
        "Ore tételének következménye. Az n/2 korlát éles: ha 49-re csökkentenénk 50 helyett 100 csúcsnál, két 50-csúcsú teljes gráf uniója cáfolja (nem összefüggő, mégis minden fok 49).",
      proofSketch: [
        [
          { kind: "text", value: "Ha minden fok " },
          { kind: "math", value: "\\ge n/2" },
          { kind: "text", value: ", akkor bármely nemszomszédos " },
          { kind: "math", value: "u,v" },
          { kind: "text", value: " párra " },
          { kind: "math", value: "d(u)+d(v)\\ge \\tfrac{n}{2}+\\tfrac{n}{2}=n" },
          { kind: "text", value: "." },
        ],
        "Tehát teljesül Ore feltétele, így Ore tétele szerint van Hamilton-kör.",
      ],
    },
    {
      name: "Euler tétele",
      statement: [
        { kind: "text", value: "Legyen G összefüggő gráf. (i) G-ben akkor és csak akkor van Euler-körséta, ha minden csúcs foka páros. (ii) G-ben akkor és csak akkor van Euler-séta, ha legfeljebb két páratlan fokú csúcsa van." },
      ],
      intuition:
        "Ez TELJES (szükséges és elégséges) feltétel — szemben a Hamilton-esettel. A páratlan fokú csúcsok száma mindig páros (kézfogás-lemma), ezért „legfeljebb két páratlan” pontosan a 0 vagy 2 esetet jelenti; két páratlan esetén a séta a két páratlan csúcs között fut.",
      proofSketch: [
        "Szükségesség: egy Euler-séta minden belső csúcson áthaladva párosával fogyasztja a rá illeszkedő éleket (be is lép, ki is), ezért minden ilyen csúcs foka páros. Körsétánál a kezdőcsúcs is, nyílt sétánál csak a két végpont lehet páratlan.",
        "Elégségesség (Hierholzer): páros fokoknál egy csúcsból „vaktában, elakadásig” sétálva csak a kiindulócsúcsban akadhatunk el — így körsétát kapunk (4.3. Lemma).",
        "Ha maradt fel nem használt él, az a már megtalált körséta egy csúcsánál kezdődik; onnan újabb körsétát fűzünk be. Ezt ismételve az összes élt lefedjük: kész az Euler-körséta.",
        [
          { kind: "text", value: "(ii) Két páratlan csúcs (" },
          { kind: "math", value: "x,y" },
          { kind: "text", value: ") esetén húzzunk be egy új " },
          { kind: "math", value: "xy" },
          { kind: "text", value: " élt: most minden fok páros, van Euler-körséta; abból az új élt törölve Euler-sétát kapunk x-ből y-ba." },
        ],
      ],
    },
  ],

  graphs: [
    hamiltonCycleGraph,
    necessaryGraph,
    diracGraph,
    eulerCircuitGraph,
    eulerTrailGraph,
  ],

  pitfalls: [
    {
      text: "**Hamilton = csúcsok, Euler = élek.** Ez a leggyakoribb keverés. Hamilton-út/-kör minden CSÚCSot érint egyszer; Euler-séta/-körséta minden ÉLt jár be egyszer.",
    },
    {
      text: "A csúcstörléses feltétel **csak szükséges**, nem elégséges: vele csak a NEMlétet lehet bizonyítani. A Petersen-gráf teljesíti, mégsincs benne Hamilton-kör.",
    },
    {
      text: "Dirac és Ore **csak elégséges** feltételek, és **csak egyszerű gráfra, $n\\ge 3$ esetén**. Vigyázat a megfogalmazással: **Dirac feltételéből következik Ore feltétele** (mert $n/2+n/2=n$), fordítva nem — ezért **Ore tétele az általánosabb**, és **Dirac tétele Ore tételének következménye**.",
    },
    {
      text: "Euler tétele **összefüggő** gráfra szól. Több különálló kör uniójában minden fok páros, mégsincs Euler-körséta — mert a komponensek között nincs átjárás (izolált pontoktól eltekintve).",
    },
    {
      text: "A páratlan fokú csúcsok száma mindig páros, ezért „legfeljebb két páratlan” valójában **0 vagy 2** páratlant jelent. Pontosan 1 páratlan fokú csúcs lehetetlen.",
    },
  ],

  quiz: [
    {
      id: "03-q1",
      question: "Mi a különbség a Hamilton-kör és az Euler-körséta között?",
      answer:
        "A Hamilton-kör minden CSÚCSot pontosan egyszer érint (az élekkel nem törődik). Az Euler-körséta minden ÉLt pontosan egyszer jár be (egy csúcson többször is áthaladhat). Hamilton = csúcsok, Euler = élek.",
    },
    {
      id: "03-q2",
      question: "Mond ki egy szükséges feltételt Hamilton-kör létezésére, és mire használható?",
      answer:
        "Ha van Hamilton-kör, akkor bármely k csúcs törlésével legfeljebb k komponens marad (Hamilton-útnál ≤ k+1). Mivel csak szükséges, kizárólag a NEMlét bizonyítására jó: ha k csúcs törlésével több mint k (illetve k+1) komponens keletkezik, akkor nincs Hamilton-kör (illetve -út).",
    },
    {
      id: "03-q3",
      question: "Mit mond Dirac és Ore tétele, és mi köztük a kapcsolat?",
      answer:
        "Ore: ha n ≥ 3 egyszerű gráfban minden nemszomszédos u,v párra d(u)+d(v) ≥ n, akkor van Hamilton-kör. Dirac: ha minden fok ≥ n/2, akkor van Hamilton-kör. Kapcsolat: Dirac feltételéből következik Ore feltétele, mert két nemszomszédos csúcsra d(u)+d(v) ≥ n/2+n/2 = n — vagyis Ore tétele az általánosabb, és Dirac tétele Ore tételének következménye (fordítva nem igaz). Mindkettő csak elégséges feltétel.",
    },
    {
      id: "03-q4",
      question: "Mi az Euler-körséta, illetve Euler-séta létezésének pontos feltétele?",
      answer:
        "Összefüggő gráfban: Euler-körséta pontosan akkor van, ha minden csúcs foka páros; Euler-séta pontosan akkor, ha legfeljebb két páratlan fokú csúcs van (azaz 0 vagy 2). Két páratlan esetén a séta a két páratlan csúcs között fut. Ez teljes (szükséges ÉS elégséges) feltétel.",
    },
    {
      id: "03-q5",
      question: "Miért kell az Euler-körsétához minden csúcs fokának párosnak lennie? (szükségesség)",
      answer:
        "Mert a körséta minden áthaladáskor párosával fogyasztja egy csúcs éleit: egy élen belép, egy másikon kilép. Mivel a séta minden élt pontosan egyszer tartalmaz, minden csúcsra páros sok él illeszkedik. (A kezdőcsúcsnál is, mert oda visszaérünk.)",
    },
    {
      id: "03-q6",
      question: "Hogyan bizonyítja Hierholzer algoritmusa az Euler-tétel elégségességét?",
      answer:
        "Páros fokoknál egy csúcsból vaktában sétálva csak a kiindulócsúcsban akadhatunk el (a páros fok miatt mindig van ki nem használt él a köztes csúcsoknál) — így körsétát kapunk. Ha maradt él, az a már meglévő körséta egy csúcsánál kezdődik; onnan újabb körsétát fűzünk be. Ezt ismételve minden élt lefedünk.",
    },
  ],
};
