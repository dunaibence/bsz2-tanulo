import type { Topic, GraphSpec } from "../types";
import { dijkstraSteps } from "../../lib/dijkstra";

// Dijkstra példa-gráf (irányítatlan, súlyozott), s = A.
const dijkstraNodes = [
  { id: "A", x: 18, y: 50 },
  { id: "B", x: 42, y: 22 },
  { id: "C", x: 42, y: 78 },
  { id: "D", x: 68, y: 36 },
  { id: "E", x: 70, y: 70 },
  { id: "F", x: 90, y: 52 },
];
const dijkstraEdges = [
  { from: "A", to: "B", weight: 2 },
  { from: "A", to: "C", weight: 5 },
  { from: "B", to: "C", weight: 1 },
  { from: "B", to: "D", weight: 7 },
  { from: "C", to: "E", weight: 4 },
  { from: "D", to: "E", weight: 1 },
  { from: "D", to: "F", weight: 3 },
  { from: "E", to: "F", weight: 5 },
];

const dijkstraGraph: GraphSpec = {
  id: "dijkstra-demo",
  title: "Dijkstra algoritmusa (s = A)",
  caption:
    "A csúcs feletti szám az aktuális becsült távolság. Indigo = véglegesített (S-ben), borostyán = épp vizsgált él/csúcs. A vastag élek a legrövidebb-út fát adják.",
  nodes: dijkstraNodes,
  edges: dijkstraEdges,
  steps: dijkstraSteps({
    nodeIds: dijkstraNodes.map((n) => n.id),
    edges: dijkstraEdges,
    start: "A",
  }),
};

export const topic01: Topic = {
  id: "01",
  number: 1,
  title: "Gráfelméleti alapfogalmak; Dijkstra algoritmusa",
  fullTitle:
    "Gráf, egyszerű gráf, komplementer gráf, izomorfia, részgráf, feszített részgráf, élsorozat, séta, út, kör, összefüggő gráf, (összefüggő) komponens. A legrövidebb út feladat nemnegatív élsúlyokkal, Dijkstra algoritmusa.",
  status: "ready",

  oralOpening: `Ezt a tételt érdemes **definícióvezérelten** felépíteni: először a **gráf** és az **egyszerű gráf**, majd a **részgráf**, **komplementer** és **izomorfia**.

Ezután jön az **élsorozat–séta–út–kör** fogalomköre és az **összefüggőség/komponens**.

Végül a nemnegatív élsúlyú **legrövidebb út feladat** és **Dijkstra algoritmusa** zárja a sort.`,

  definitions: [
    {
      term: "Gráf, egyszerű gráf",
      body: [
        { kind: "text", value: "Csúcsokból és az ezeket összekötő élekből álló struktúra, " },
        { kind: "math", value: "G=(V,E)" },
        { kind: "text", value: ". Egyszerű gráfban " },
        { kind: "math", value: "V \\ne \\emptyset" },
        { kind: "text", value: " véges halmaz, " },
        { kind: "math", value: "E" },
        { kind: "text", value: " pedig " },
        { kind: "math", value: "V" },
        { kind: "text", value: " kételemű részhalmazainak halmaza: nincs hurokél és nincs párhuzamos él." },
      ],
    },
    {
      term: "Fokszám (kézfogás-lemma)",
      body: [
        { kind: "math", value: "d(v)" },
        { kind: "text", value: " a " },
        { kind: "math", value: "v" },
        { kind: "text", value: " csúcsra illeszkedő élek száma (hurokél kétszer számít). A fokok összege az élszám kétszerese:" },
      ],
      formula: "\\sum_{v \\in V} d(v) = 2\\,|E(G)|",
    },
    {
      term: "Komplementer gráf",
      body: [
        { kind: "text", value: "Csak egyszerű gráfra. " },
        { kind: "math", value: "V(\\bar G)=V(G)" },
        { kind: "text", value: ", és két különböző csúcs pontosan akkor szomszédos " },
        { kind: "math", value: "\\bar G" },
        { kind: "text", value: "-ben, ha " },
        { kind: "math", value: "G" },
        { kind: "text", value: "-ben nem." },
      ],
    },
    {
      term: "Részgráf, feszített részgráf",
      body: "Részgráf: csúcsok és élek törlésével kapható (csúcs törlésekor a ráilleszkedő élek is törlődnek). Feszített részgráf: csak csúcsokat törlünk; az X csúcshalmaz által feszített részgráf G minden olyan élét tartalmazza, melynek mindkét végpontja X-ben van.",
    },
    {
      term: "Izomorfia",
      body: [
        { kind: "math", value: "G \\cong H" },
        { kind: "text", value: ", ha van olyan " },
        { kind: "math", value: "f:V(G)\\to V(H)" },
        { kind: "text", value: " bijekció, amely minden csúcspár között megőrzi az élek számát. Szükséges (de nem elégséges) feltétel: azonos csúcs- és élszám, azonos fokszámsorozat." },
      ],
    },
    {
      term: "Élsorozat, séta, út, kör",
      body: "Élsorozat: P = (v₀, e₁, v₁, …, eₖ, vₖ), hossza k. Séta: az élek nem ismétlődnek. Út: a csúcsok nem ismétlődnek (minden út séta is). Kör: pozitív hosszú, zárt élsorozat, ahol az első és utolsó csúcs azonos, a többi különböző (egyszerű gráfban legalább 3 hosszú).",
    },
    {
      term: "Összefüggőség, komponens",
      body: [
        { kind: "text", value: "G összefüggő, ha bármely két csúcsa között van út. A " },
        { kind: "math", value: "v" },
        { kind: "text", value: " komponense a " },
        { kind: "math", value: "v" },
        { kind: "text", value: "-ből elérhető csúcsok által feszített részgráf. A komponensek felosztják a csúcshalmazt." },
      ],
    },
    {
      term: "Legrövidebb út feladat",
      body: [
        { kind: "text", value: "Adott " },
        { kind: "math", value: "G=(V,E)" },
        { kind: "text", value: ", " },
        { kind: "math", value: "w:E\\to\\mathbb{R}^{+}_{0}" },
        { kind: "text", value: " nemnegatív élsúly és " },
        { kind: "math", value: "s\\in V" },
        { kind: "text", value: " forrás. Cél: minden " },
        { kind: "math", value: "v" },
        { kind: "text", value: "-re a legkisebb összsúlyú " },
        { kind: "math", value: "s\\to v" },
        { kind: "text", value: " út hossza." },
      ],
    },
  ],

  theorems: [
    {
      name: "Kulcsállítás (élsorozat → út)",
      statement:
        "Ha van u-ból v-be vezető élsorozat, akkor van u-ból v-be vezető út is.",
      intuition:
        "Az ismétlődő csúcsok közötti szakaszokat (hurkokat) ki lehet vágni, a maradék már út.",
    },
    {
      name: "Dijkstra algoritmusa",
      statement: [
        { kind: "text", value: "Nemnegatív élsúlyok mellett helyesen meghatározza a legrövidebb utakat " },
        { kind: "math", value: "s" },
        { kind: "text", value: "-ből minden csúcsba. Tartunk egy " },
        { kind: "math", value: "S" },
        { kind: "text", value: " (véglegesített) halmazt; mindig a legkisebb becsült távolságú " },
        { kind: "math", value: "S" },
        { kind: "text", value: "-en kívüli csúcsot véglegesítjük, majd relaxáljuk a belőle induló éleket." },
      ],
      intuition:
        "A még nem véglegesített csúcsok közül a legkisebb ideiglenes távolságú csúcs távolsága már nem javulhat — épp ezért használhatjuk ki, hogy nincs negatív él.",
      proofSketch: [
        "Kezdés: táv(s)=0, minden más csúcs táv-a ∞, S=∅.",
        "Amíg S ≠ V: válaszd az S-en kívüli minimális táv-ú u csúcsot, tedd S-be.",
        [
          { kind: "text", value: "Relaxálás: minden " },
          { kind: "math", value: "u\\to v" },
          { kind: "text", value: " élre, ha " },
          { kind: "math", value: "\\text{táv}(u)+w(u,v) < \\text{táv}(v)" },
          { kind: "text", value: ", frissítsd táv(v)-t és az előző(v) mutatót." },
        ],
        "Helyesség: ha lenne rövidebb út a most véglegesített u-hoz, az egy S-en kívüli, kisebb távolságú csúcson menne át — ellentmondás. Itt döntő, hogy az élsúlyok nemnegatívak.",
      ],
      formula: "O(n^2) \\;\\text{(tömbös)},\\qquad O((n+m)\\log n)\\;\\text{(kupacos)}",
    },
  ],

  graphs: [dijkstraGraph],

  pitfalls: [
    { text: "Komplementer gráfot csak egyszerű gráfra definiálunk." },
    {
      text: "Feszített részgráf ≠ feszítőfa: az első csúcsok által meghatározott részgráf, a második minden csúcsot tartalmazó fa.",
    },
    { text: "Séta és út definícióját ne keverd: sétánál az élek, útnál a csúcsok nem ismétlődnek." },
    { text: "Dijkstra csak nemnegatív élsúlyokra helyes — negatív él esetén egy „kész” csúcs távolsága még javulhatna." },
  ],

  quiz: [
    {
      id: "01-q1",
      question: "Miért igaz, hogy élsorozatból mindig kivágható út?",
      answer:
        "Mert az ismétlődő csúcsok közötti szakaszokat (köröket/hurkokat) eltávolítva olyan élsorozat marad, amelyben már nem ismétlődik csúcs — ez definíció szerint út.",
    },
    {
      id: "01-q2",
      question: "Miért nem elég az azonos fokszámsorozat az izomorfiához?",
      answer:
        "Az azonos fokszámsorozat csak szükséges feltétel: léteznek azonos fokszámsorozatú, mégsem izomorf gráfok. Az izomorfiához élmegőrző bijekció kell.",
    },
    {
      id: "01-q3",
      question: "Mit jelent Dijkstra algoritmusában az S (vagy K) halmaz?",
      answer:
        "A már véglegesített csúcsok halmaza, amelyek legrövidebb távolsága s-től már biztosan végleges. Minden lépésben a legkisebb becsült távolságú, S-en kívüli csúcs kerül be.",
    },
    {
      id: "01-q4",
      question: "Mi romlik el Dijkstránál negatív él esetén?",
      answer:
        "A véglegesítés helyessége: egy már „kész” csúcs távolsága később egy negatív élen át mégis csökkenhetne, így a kapott távolságok hibásak lehetnek.",
    },
    {
      id: "01-q5",
      question: "Mondd ki a kézfogás-lemmát.",
      answer:
        "A csúcsok fokszámainak összege egyenlő az élszám kétszeresével: ∑ d(v) = 2·|E(G)|. Következmény: a páratlan fokú csúcsok száma páros.",
    },
  ],
};
