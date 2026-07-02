import type { Topic, GraphSpec } from "../types";
import { disjointPathSteps } from "../../lib/disjointPaths";

/* ───────────────── Diszjunkt utak interaktív példa (λ=3, κ=2) ─────────────────
 * Irányított gráf, ahol s→t között 3 ÉLdiszjunkt út van, de csak 2 PONTdiszjunkt:
 * az m csúcs „palacknyak”, két út is áthalad rajta. Szépen szemlélteti, hogy
 * az éldiszjunkt utak száma (λ) nagyobb lehet a pontdiszjunktokénál (κ).
 */
const dpNodes = [
  { id: "s", x: 8, y: 50 },
  { id: "a", x: 32, y: 20 },
  { id: "b", x: 32, y: 50 },
  { id: "e", x: 30, y: 82 },
  { id: "m", x: 52, y: 35 },
  { id: "c", x: 72, y: 18 },
  { id: "d", x: 72, y: 50 },
  { id: "f", x: 58, y: 82 },
  { id: "t", x: 92, y: 50 },
];
const dpEdges = [
  { from: "s", to: "a", directed: true },
  { from: "s", to: "b", directed: true },
  { from: "s", to: "e", directed: true },
  { from: "a", to: "m", directed: true },
  { from: "b", to: "m", directed: true },
  { from: "m", to: "c", directed: true },
  { from: "m", to: "d", directed: true },
  { from: "c", to: "t", directed: true },
  { from: "d", to: "t", directed: true },
  { from: "e", to: "f", directed: true },
  { from: "f", to: "t", directed: true },
];

const disjointGraph: GraphSpec = {
  id: "disjoint-paths-demo",
  title: "Éldiszjunkt utak keresése — $\\lambda_G(s,t)$ lépésről lépésre",
  caption:
    "Ismételten keresünk egy szabad s→t utat (BFS), lefoglaljuk az éleit (vastag indigo), majd újra keresünk. Itt 3 éldiszjunkt út van → $\\lambda_G(s,t)$ = 3. FONTOS: a 2. és 3. út is áthalad az m csúcson, ezért PONTdiszjunktból csak 2 van → $\\kappa_G(s,t)$ = 2. Ezt mutatja a következő, statikus ábra is.",
  nodes: dpNodes,
  edges: dpEdges,
  steps: disjointPathSteps({
    nodeIds: dpNodes.map((n) => n.id),
    edges: dpEdges,
    start: "s",
    target: "t",
  }),
};

/* ──────────────── λ vs κ statikus szemléltető: m a palacknyak ────────────────
 * Ugyanaz a gráf; kiemeljük az m csúcsot (frontier) mint pontlefogó halmaz egy
 * elemét. {m, f} egy 2 elemű csúcshalmaz, ami lefogja az összes s→t utat.
 */
const cutGraph: GraphSpec = {
  id: "vertex-cut-demo",
  title: "$\\kappa_G(s,t)$ = 2: az {m, f} csúcshalmaz lefog minden s→t utat",
  caption:
    "Az m és f csúcsok törlésével (a rájuk illeszkedő élekkel) nincs több s→t út: minden út áthalad m-en VAGY f-en. Ez egy 2 elemű, az utakat lefogó csúcshalmaz → Menger szerint $\\kappa_G(s,t)$ = 2. Bár $\\lambda$ = 3 (három éldiszjunkt út), pontdiszjunktból csak 2 fér el, mert m egyetlen úton lehet csak rajta.",
  nodes: dpNodes,
  edges: dpEdges,
  frontierNodes: ["m", "f"],
};

export const topic09: Topic = {
  id: "09",
  number: 9,
  title: "A folyamprobléma általánosításai; Menger tételei",
  fullTitle:
    "A folyamprobléma általánosításai. Menger pontpárok közötti éldiszjunkt és pontdiszjunkt utak létezésére vonatkozó tételei irányított és irányítatlan gráfban (a pontdiszjunkt esetekben bizonyítás nélkül), $\\lambda_G(s,t)$ és $\\kappa_G(s,t)$ fogalma. Éldiszjunkt utak létezésének eldöntése (irányított és irányítatlan gráfban) folyamok segítségével.",
  status: "ready",

  oralOpening: `Ez a tétel megmutatja, milyen rugalmas eszköz a **maximális folyam**. Először néhány gyakorlati **általánosítást** vezetünk vissza az alap-feladatra egyszerű trükkökkel (több termelő/fogyasztó, irányítatlan élek, pont-kapacitás), így ezek is megoldhatók a **javítóutas algoritmussal**.

A tétel lényege azonban **Menger tétele**: két csúcs közötti **diszjunkt utak** maximális száma egyenlő az ezeket az utakat **lefogó halmaz** minimális méretével. Ez közvetlenül a [[ford-fulkerson|Ford–Fulkerson tétel]] speciális esete.

Ezért érdemes a **folyamokkal** kezdeni: belőlük származtatjuk az éldiszjunkt utakat (**10.1. Lemma**), majd kimondjuk a **négy Menger-tételt** (él/pont × irányított/irányítatlan), végül bevezetjük a $\\lambda_G(s,t)$ és $\\kappa_G(s,t)$ jelöléseket.`,

  definitions: [
    {
      term: "Éldiszjunkt és pontdiszjunkt utak",
      body: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "s\\to t" },
        { kind: "text", value: " vezető " },
        { kind: "math", value: "P_1,\\dots,P_k" },
        { kind: "text", value: " utak ÉLdiszjunktak, ha semelyik kettőnek nincs közös ÉLe. PONTdiszjunktak (csúcsdiszjunktak), ha semelyik kettőnek nincs " },
        { kind: "math", value: "s" },
        { kind: "text", value: "-től és " },
        { kind: "math", value: "t" },
        { kind: "text", value: "-től különböző közös CSÚCSa. A pontdiszjunktság erősebb: pontdiszjunkt ⟹ éldiszjunkt, de visszafelé nem." },
      ],
    },
    {
      term: "Utakat lefogó élhalmaz",
      body: [
        { kind: "text", value: "A " },
        { kind: "math", value: "Z\\subseteq E(G)" },
        { kind: "text", value: " élhalmaz lefogja az " },
        { kind: "math", value: "s\\to t" },
        { kind: "text", value: " utakat, ha MINDEN ilyen út tartalmaz " },
        { kind: "math", value: "Z" },
        { kind: "text", value: "-beli élt. Másképp: " },
        { kind: "math", value: "Z" },
        { kind: "text", value: " elhagyása után nincs többé " },
        { kind: "math", value: "s\\to t" },
        { kind: "text", value: " út. (Nem keverendő a párosításoknál tanult lefogó élhalmazzal!)" },
      ],
    },
    {
      term: "Utakat lefogó csúcshalmaz",
      body: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "Y\\subseteq V(G)" },
        { kind: "text", value: " csúcshalmaz (ahol " },
        { kind: "math", value: "s,t\\notin Y" },
        { kind: "text", value: ") lefogja az " },
        { kind: "math", value: "s\\to t" },
        { kind: "text", value: " utakat, ha minden ilyen út tartalmaz " },
        { kind: "math", value: "Y" },
        { kind: "text", value: "-beli csúcsot. Az " },
        { kind: "math", value: "s,t\\notin Y" },
        { kind: "text", value: " kikötés kell, ezért a pontdiszjunkt tételekben feltesszük, hogy " },
        { kind: "math", value: "s" },
        { kind: "text", value: " és " },
        { kind: "math", value: "t" },
        { kind: "text", value: " nem szomszédos." },
      ],
    },
    {
      term: "$\\lambda_G(s,t)$ — éldiszjunkt utak maximális száma",
      body: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "s" },
        { kind: "text", value: "-ből " },
        { kind: "math", value: "t" },
        { kind: "text", value: "-be vezető éldiszjunkt utak maximális száma " },
        { kind: "math", value: "G" },
        { kind: "text", value: "-ben (irányított vagy irányítatlan). Menger szerint egyenlő a lefogó élhalmazok minimális méretével." },
      ],
      formula: "\\lambda_G(s,t) = \\max\\{k : \\text{van } k \\text{ éldiszjunkt } s\\to t \\text{ út}\\}",
    },
    {
      term: "$\\kappa_G(s,t)$ — pontdiszjunkt utak maximális száma",
      body: [
        { kind: "text", value: "Az " },
        { kind: "math", value: "s\\to t" },
        { kind: "text", value: " vezető pontdiszjunkt utak maximális száma. Menger szerint (ha " },
        { kind: "math", value: "s,t" },
        { kind: "text", value: " nem szomszédos) egyenlő a lefogó csúcshalmazok minimális méretével. Mindig " },
        { kind: "math", value: "\\kappa_G(s,t)\\le\\lambda_G(s,t)" },
        { kind: "text", value: "." },
      ],
      formula: "\\kappa_G(s,t) = \\max\\{k : \\text{van } k \\text{ pontdiszjunkt } s\\to t \\text{ út}\\}",
    },
  ],

  theorems: [
    {
      name: "A folyamprobléma általánosításai (visszavezetések)",
      statement: [
        { kind: "text", value: "Három gyakori általánosítás mind visszavezethető az alap maximális-folyam feladatra, ezért a javítóutas algoritmussal hatékonyan megoldható: (1) több termelő/fogyasztó; (2) irányítatlan élek; (3) pont-kapacitás." },
      ],
      intuition:
        "A visszavezetés filozófiája: ne új algoritmust írj, hanem alakítsd át a bemenetet úgy, hogy a régi algoritmus pont a kívánt dolgot számolja. Mindhárom trükk a hálózat ügyes kibővítése.",
      proofSketch: [
        [
          { kind: "text", value: "Több termelő/fogyasztó: vegyünk fel egy szuper-forrást " },
          { kind: "math", value: "S" },
          { kind: "text", value: " és szuper-nyelőt " },
          { kind: "math", value: "T" },
          { kind: "text", value: ". " },
          { kind: "math", value: "S" },
          { kind: "text", value: "-ből minden " },
          { kind: "math", value: "s_i" },
          { kind: "text", value: "-be, és minden " },
          { kind: "math", value: "t_j" },
          { kind: "text", value: "-ből " },
          { kind: "math", value: "T" },
          { kind: "text", value: "-be húzunk gyakorlatilag végtelen (elég nagy) kapacitású élt. Az " },
          { kind: "math", value: "S\\to T" },
          { kind: "text", value: " max folyam adja a megoldást." },
        ],
        [
          { kind: "text", value: "Irányítatlan élek: minden " },
          { kind: "math", value: "\\{u,v\\}" },
          { kind: "text", value: " élt cseréljünk két irányítottra, " },
          { kind: "math", value: "(u,v)" },
          { kind: "text", value: " és " },
          { kind: "math", value: "(v,u)" },
          { kind: "text", value: ", azonos " },
          { kind: "math", value: "c(e)" },
          { kind: "text", value: " kapacitással. Ha a végén mindkét irányon pozitív lenne a folyam, vonjuk ki a kisebbiket (a min-t) mindkettőből — így legföljebb az egyik marad pozitív." },
        ],
        [
          { kind: "text", value: "Pont-kapacitás: a " },
          { kind: "math", value: "c(v)" },
          { kind: "text", value: " kapacitású " },
          { kind: "math", value: "v" },
          { kind: "text", value: " csúcsot „húzzuk szét” egy " },
          { kind: "math", value: "(v_1,v_2)" },
          { kind: "text", value: " éllé: a " },
          { kind: "math", value: "v" },
          { kind: "text", value: "-be érkező élek " },
          { kind: "math", value: "v_1" },
          { kind: "text", value: "-be futnak, a kilépők " },
          { kind: "math", value: "v_2" },
          { kind: "text", value: "-ből indulnak, és " },
          { kind: "math", value: "c(v_1,v_2)=c(v)" },
          { kind: "text", value: ". Ez a „pont-széthúzás” a pontdiszjunkt Menger-tételek kulcsötlete is." },
        ],
        [
          { kind: "text", value: "Érdekesség: a páros gráfok maximális párosítása szintén folyam-feladat — irányítsuk " },
          { kind: "math", value: "A\\to B" },
          { kind: "text", value: ", vegyünk fel " },
          { kind: "math", value: "s,t" },
          { kind: "text", value: " csúcsot, minden élkapacitás 1. A javítóutas folyam-algoritmus ekkor pont a párosító javítóutas eljárássá specializálódik." },
        ],
      ],
    },
    {
      name: "10.1. Lemma — folyamból éldiszjunkt utak",
      statement: [
        { kind: "text", value: "Ha " },
        { kind: "math", value: "f" },
        { kind: "text", value: " egy " },
        { kind: "math", value: "m_f=d" },
        { kind: "text", value: " értékű, minden élen 0/1 értéket felvevő folyam az " },
        { kind: "math", value: "s\\to t" },
        { kind: "text", value: " hálózatban, akkor " },
        { kind: "math", value: "G" },
        { kind: "text", value: "-ben van " },
        { kind: "math", value: "d" },
        { kind: "text", value: " éldiszjunkt irányított út " },
        { kind: "math", value: "s" },
        { kind: "text", value: "-ből " },
        { kind: "math", value: "t" },
        { kind: "text", value: "-be, amelyek minden élén " },
        { kind: "math", value: "f(e)=1" },
        { kind: "text", value: "." },
      ],
      intuition:
        "Egy egészértékű folyam tulajdonképpen szétbontható darab éldiszjunkt útra. Ez a híd a folyamok és a diszjunkt utak között — innen lesz minden Menger-tétel a Ford-Fulkerson tétel következménye.",
      proofSketch: [
        [
          { kind: "text", value: "Tekintsük " },
          { kind: "math", value: "G_f" },
          { kind: "text", value: "-et: csak azok az élek, ahol " },
          { kind: "math", value: "f(e)=1" },
          { kind: "text", value: ". A folyammegmaradás miatt minden közbenső csúcsban a be- és kifok egyenlő, " },
          { kind: "math", value: "s" },
          { kind: "text", value: "-ből viszont " },
          { kind: "math", value: "d" },
          { kind: "text", value: "-vel több él lép ki, mint be." },
        ],
        [
          { kind: "text", value: "Induljunk " },
          { kind: "math", value: "s" },
          { kind: "text", value: "-ből „vaktában”, élt csak egyszer használva: a séta csak " },
          { kind: "math", value: "t" },
          { kind: "text", value: "-ben akadhat el (máshol mindig van kilépő él). Az ismétlődő részeket kivágva kapunk egy " },
          { kind: "math", value: "P_1" },
          { kind: "text", value: " utat." },
        ],
        [
          { kind: "text", value: "Állítsuk " },
          { kind: "math", value: "P_1" },
          { kind: "text", value: " élein " },
          { kind: "math", value: "f(e)=0" },
          { kind: "text", value: "-ra: " },
          { kind: "math", value: "f" },
          { kind: "text", value: " továbbra is folyam, értéke " },
          { kind: "math", value: "d-1" },
          { kind: "text", value: ". Ismételve kapjuk " },
          { kind: "math", value: "P_2,\\dots,P_d" },
          { kind: "text", value: "-t; ezek éldiszjunktak, mert minden kiválasztott út éleit kinulláztuk." },
        ],
        "Algoritmikus: az utak BFS-sel kereshetők a G_f gráfon, így hatékony az eljárás.",
      ],
    },
    {
      name: "10.3.–10.4. Tétel — Menger éldiszjunkt utakra",
      statement: [
        { kind: "text", value: "Adott " },
        { kind: "math", value: "G" },
        { kind: "text", value: " (irányított VAGY irányítatlan), " },
        { kind: "math", value: "s\\ne t" },
        { kind: "text", value: " és " },
        { kind: "math", value: "k\\ge 1" },
        { kind: "text", value: ". Ekvivalens: (i) van " },
        { kind: "math", value: "k" },
        { kind: "text", value: " éldiszjunkt " },
        { kind: "math", value: "s\\to t" },
        { kind: "text", value: " út; (ii) nincs " },
        { kind: "math", value: "\\le k-1" },
        { kind: "text", value: " élű lefogó élhalmaz; (iii) a " },
        { kind: "math", value: "c\\equiv 1" },
        { kind: "text", value: " hálózatban a max folyam ≥ " },
        { kind: "math", value: "k" },
        { kind: "text", value: " (irányítatlan esetben minden élt két irányítottra cserélve)." },
      ],
      intuition:
        "Minimax-tétel: a max éldiszjunkt utak száma = min lefogó élhalmaz mérete. Pontosan a Ford-Fulkerson (max folyam = min vágás) átfogalmazása, ha minden kapacitás 1.",
      proofSketch: [
        [
          { kind: "text", value: "(i)⇒(ii): " },
          { kind: "math", value: "k" },
          { kind: "text", value: " éldiszjunkt útból mindegyik tartalmaz a lefogó " },
          { kind: "math", value: "Z" },
          { kind: "text", value: "-ből egy élt, és ezek különbözők (éldiszjunktság) → " },
          { kind: "math", value: "|Z|\\ge k" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "text", value: "(ii)⇒(iii): bármely " },
          { kind: "math", value: "X" },
          { kind: "text", value: " vágásra a kilépő élek lefogják az utakat, így " },
          { kind: "math", value: "c(X)\\ge k" },
          { kind: "text", value: ". Minden vágás ≥ " },
          { kind: "math", value: "k" },
          { kind: "text", value: " → Ford-Fulkerson szerint a max folyam ≥ " },
          { kind: "math", value: "k" },
          { kind: "text", value: "." },
        ],
        [
          { kind: "text", value: "(iii)⇒(i): az egészértékű max folyam (egészértékű­ségi lemma) 0/1 értékű, így a 10.1. Lemma " },
          { kind: "math", value: "d\\ge k" },
          { kind: "text", value: " éldiszjunkt utat ad." },
        ],
        "Irányítatlan eset: minden élt két irányítottra cserélünk; ha mindkét irányon folyna, kivonjuk a min-t (lásd a visszavezetést), és a 10.1. Lemmából kapott irányított utak megfelelnek irányítatlan éldiszjunkt utaknak.",
      ],
    },
    {
      name: "10.8.–10.9. Tétel — Menger pontdiszjunkt utakra (biz. nélkül)",
      statement: [
        { kind: "text", value: "Adott " },
        { kind: "math", value: "G" },
        { kind: "text", value: ", " },
        { kind: "math", value: "s\\ne t" },
        { kind: "text", value: ", " },
        { kind: "math", value: "(s,t)\\notin E(G)" },
        { kind: "text", value: " (azaz nem szomszédosak) és " },
        { kind: "math", value: "k\\ge 1" },
        { kind: "text", value: ". Ekvivalens: (i) van " },
        { kind: "math", value: "k" },
        { kind: "text", value: " pontdiszjunkt " },
        { kind: "math", value: "s\\to t" },
        { kind: "text", value: " út; (ii) nincs " },
        { kind: "math", value: "\\le k-1" },
        { kind: "text", value: " csúcsú lefogó csúcshalmaz; (iii) a pont-széthúzással kapott hálózatban a max folyam ≥ " },
        { kind: "math", value: "k" },
        { kind: "text", value: "." },
      ],
      intuition:
        "Ugyanaz a minimax az élek helyett a CSÚCSokra. A trükk a pont-széthúzás: minden belső v csúcsot egy (v₁,v₂) éllé bontunk 1 kapacitással, így „egy csúcson legföljebb egy út mehet át” átfordul „egy élen legföljebb egységnyi folyam” feltétellé. A vizsgán bizonyítás nélkül kérendő.",
      proofSketch: [
        "Pont-széthúzás: minden s,t-től különböző v csúcs → (v₁,v₂) él, c=1. Az így kapott hálózat éldiszjunkt útjai megfelelnek az eredeti pontdiszjunkt útjainak.",
        "Az (s,t)∉E feltétel kell: ha s és t szomszédos volna, az 1 hosszú út egyetlen lefogó csúcshalmazzal sem fogható le, mert annak nincs belső csúcsa.",
        "A részletes bizonyítás visszavezeti a kérdést a 10.3./10.4. éldiszjunkt tételekre a pont-széthúzott gráfon — ezt a vizsgán nem kell levezetni.",
      ],
    },
    {
      name: "10.5. és 10.10. Következmény — Menger min-max alakja",
      statement: [
        { kind: "text", value: "Minden " },
        { kind: "math", value: "G" },
        { kind: "text", value: "-re és " },
        { kind: "math", value: "s\\ne t" },
        { kind: "text", value: "-re: " },
        { kind: "math", value: "\\lambda_G(s,t)=\\lambda'_G(s,t)" },
        { kind: "text", value: " (éldiszjunkt utak max = lefogó élhalmaz min). Továbbá, ha " },
        { kind: "math", value: "s,t" },
        { kind: "text", value: " nem szomszédos, " },
        { kind: "math", value: "\\kappa_G(s,t)=\\kappa'_G(s,t)" },
        { kind: "text", value: " (pontdiszjunkt utak max = lefogó csúcshalmaz min)." },
      ],
      formula: "\\lambda_G(s,t)=\\lambda'_G(s,t),\\qquad \\kappa_G(s,t)=\\kappa'_G(s,t)",
      intuition:
        "Ez a két egyenlőség a Menger-tételek „minimax” formája — ugyanaz, mint a Ford-Fulkerson max folyam = min vágás, csak utak nyelvén. Számoláshoz pedig az alsó és felső korlát összeszorítása a recept: mutass k diszjunkt utat ($\\lambda$ ≥ k), és egy k méretű lefogó halmazt ($\\lambda$ ≤ k); a kettőből $\\lambda$ = k.",
      proofSketch: [
        [
          { kind: "text", value: "Definíció szerint " },
          { kind: "math", value: "\\lambda_G(s,t)\\ge k" },
          { kind: "text", value: " ⟺ van " },
          { kind: "math", value: "k" },
          { kind: "text", value: " éldiszjunkt út, és " },
          { kind: "math", value: "\\lambda'_G(s,t)\\ge k" },
          { kind: "text", value: " ⟺ nincs " },
          { kind: "math", value: "\\le k-1" },
          { kind: "text", value: " élű lefogó halmaz." },
        ],
        "A 10.3./10.4. Tétel (i)⟺(ii) szerint ez a két dolog minden k-ra egyszerre igaz, így a két szám megegyezik. A $\\kappa$-ra ugyanígy a 10.8./10.9. Tételből.",
        "Példa (10.1. ábra): 3 éldiszjunkt út látszik ($\\lambda$ ≥ 3), a Z = {(o,p),(u,p),(y,z)} 3 élű lefogó halmaz ($\\lambda$ ≤ 3) → $\\lambda_G(s,t)$ = 3.",
      ],
    },
  ],

  graphs: [disjointGraph, cutGraph],

  pitfalls: [
    {
      text: [
        { kind: "text", value: "PONTdiszjunkt ⟹ ÉLdiszjunkt, de NEM fordítva. A demó-gráfban " },
        { kind: "math", value: "\\lambda=3" },
        { kind: "text", value: " de " },
        { kind: "math", value: "\\kappa=2" },
        { kind: "text", value: ": az " },
        { kind: "math", value: "m" },
        { kind: "text", value: " csúcs palacknyak." },
      ],
    },
    {
      text: [
        { kind: "text", value: "A pontdiszjunkt Menger-tételekhez KELL az " },
        { kind: "math", value: "(s,t)\\notin E(G)" },
        { kind: "text", value: " (nem szomszédosak) feltétel — különben nincs is lefogó csúcshalmaz az 1 hosszú útra." },
      ],
    },
    {
      text: "A 9. fejezet lefogó élhalmaza (utakat lefogó) nem azonos a párosításoknál tanult lefogó él-/ponthalmazzal! Csak a név hasonló.",
    },
    {
      text: "Az általánosítások visszavezetések, nem új algoritmusok: szuper-forrás/nyelő (több termelő), él-kettőzés (irányítatlan), pont-széthúzás (pont-kapacitás). A vizsgán a konstrukciót kell tudni megrajzolni.",
    },
    {
      text: "$\\lambda_G(s,t)$ kiszámításához mutass alsó korlátot (k diszjunkt út) ÉS felső korlátot (k méretű lefogó halmaz). Csak az utak megmutatása nem bizonyítja, hogy nincs több!",
    },
    {
      text: "A diszjunkt utak problémája NÉGY feladat: éldiszjunkt/pontdiszjunkt × irányított/irányítatlan. A pontdiszjunkt eseteket a vizsgán bizonyítás nélkül kérik.",
    },
  ],

  quiz: [
    {
      id: "9-q1",
      question: "Mi a különbség éldiszjunkt és pontdiszjunkt utak között, és melyik az erősebb feltétel?",
      answer:
        "Éldiszjunkt: az utaknak nincs közös ÉLük. Pontdiszjunkt: nincs s-től és t-től különböző közös CSÚCSuk. A pontdiszjunktság erősebb: ha az utak pontdiszjunktak, akkor éldiszjunktak is (közös él közös belső csúcsot adna), de visszafelé nem igaz.",
    },
    {
      id: "9-q2",
      question: "Hogyan vezetjük vissza a több termelős / több fogyasztós folyamfeladatot az alap maximális folyam feladatra?",
      answer:
        "Felveszünk egy szuper-forrás S és egy szuper-nyelő T csúcsot. S-ből minden si termelőbe, és minden tj fogyasztóból T-be húzunk egy-egy élt, gyakorlatilag végtelen (elég nagy véges) kapacitással. Az S→T maximális folyam értéke és alakja adja az eredeti feladat optimális megoldását.",
    },
    {
      id: "9-q3",
      question: "Mit jelent a „pont-széthúzás”, és melyik feladatoknál használjuk?",
      answer:
        "A c(v) kapacitású v csúcsot egy (v₁,v₂) éllé bontjuk: a v-be érkező élek v₁-be futnak, a v-ből kilépők v₂-ből indulnak, és c(v₁,v₂)=c(v). Használjuk a pont-kapacitásos folyamfeladatnál, és ez a kulcsötlet a pontdiszjunkt Menger-tételek (10.8/10.9) bizonyításában is — ott c=1, így egy csúcson legföljebb egy út mehet át.",
    },
    {
      id: "9-q4",
      question: "Mit állít a 10.1. Lemma, és miért fontos?",
      answer:
        "Ha f egy d értékű, minden élen 0/1 értékű folyam s-ből t-be, akkor G-ben van d éldiszjunkt s→t irányított út, amelyek élein f=1. Ez a híd a folyamok és a diszjunkt utak között: emiatt lesz minden Menger-tétel a Ford-Fulkerson tétel következménye. A bizonyítás konstruktív (BFS-sel utat keresünk, kinullázzuk, ismételjük), így algoritmust is ad.",
    },
    {
      id: "9-q5",
      question: "Mondd ki Menger tételét éldiszjunkt utakra (a három ekvivalens állítás).",
      answer:
        "Adott G, s≠t, k≥1. Ekvivalens: (i) van k éldiszjunkt s→t út; (ii) nincs legföljebb k−1 élű, az s→t utakat lefogó élhalmaz; (iii) a c≡1 kapacitású hálózatban a maximális folyam értéke ≥ k. Min-max alakban: $\\lambda_G(s,t)$ = $\\lambda'_G(s,t)$, azaz a max éldiszjunkt utak száma = min lefogó élhalmaz mérete.",
    },
    {
      id: "9-q6",
      question: "Miért kell a pontdiszjunkt Menger-tételekhez az (s,t)∉E(G) feltétel?",
      answer:
        "Ha s és t szomszédos, az {s,t} élbol álló 1 hosszú utat semmilyen (s-et és t-t nem tartalmazó) csúcshalmaz nem foghatja le, mert nincs belső csúcsa. Így a lefogó csúcshalmaz fogalma értelmetlen lenne, és a tétel (i)⟺(ii) ekvivalenciája elromlana. Ezért kötjük ki, hogy s és t ne legyen szomszédos.",
    },
    {
      id: "9-q7",
      question: "Hogyan döntöd el folyammal, hogy létezik-e k éldiszjunkt út s-ből t-be (irányított és irányítatlan esetben)?",
      answer:
        "Adjunk minden élnek 1 kapacitást, és határozzunk meg egy egészértékű maximális folyamot s-ből t-be (javítóutas algoritmus). Ha mf ≥ k, akkor a 10.1. Lemma eljárásával kapunk k éldiszjunkt utat; ha mf < k, akkor nincs ennyi (és egy k-nál kisebb vágás kilépő élei egy lefogó élhalmazt adnak). Irányítatlan gráfban előbb minden élt két irányítottra cserélünk.",
    },
    {
      id: "9-q8",
      question: "A demó-gráfban miért $\\lambda_G(s,t)$=3, de $\\kappa_G(s,t)$=2?",
      answer:
        "Három éldiszjunkt út van: s→e→f→t, s→a→m→c→t, s→b→m→d→t — ezek páronként más éleket használnak, tehát $\\lambda$=3. De a 2. és 3. út is áthalad az m csúcson, ezért pontdiszjunktból csak 2 fér el. Az {m,f} csúcshalmaz (2 elem) lefog minden s→t utat, így Menger szerint $\\kappa_G(s,t)$=2. Ez illusztrálja, hogy mindig $\\kappa$ ≤ $\\lambda$.",
    },
  ],
};
