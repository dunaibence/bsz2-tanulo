import type { Topic, GraphSpec } from "../types";
import { bfsSteps } from "../../lib/bfs";

// BFS példa-gráf (irányítatlan), start = A.
const bfsNodes = [
  { id: "A", x: 14, y: 50 },
  { id: "B", x: 38, y: 24 },
  { id: "C", x: 38, y: 76 },
  { id: "D", x: 62, y: 18 },
  { id: "E", x: 62, y: 50 },
  { id: "F", x: 62, y: 82 },
  { id: "G", x: 88, y: 50 },
];
const bfsEdges = [
  { from: "A", to: "B" },
  { from: "A", to: "C" },
  { from: "B", to: "D" },
  { from: "B", to: "E" },
  { from: "C", to: "E" },
  { from: "C", to: "F" },
  { from: "D", to: "G" },
  { from: "E", to: "G" },
  { from: "F", to: "G" },
];

const bfsGraph: GraphSpec = {
  id: "bfs-demo",
  title: "Szélességi bejárás (BFS), start = A",
  caption:
    "A csúcs feletti szám a BFS-szint (távolság A-tól élszámban). A vastag indigo élek alkotják a BFS-fát; a borostyán a most felfedezett csúcs/él.",
  nodes: bfsNodes,
  edges: bfsEdges,
  steps: bfsSteps({
    nodeIds: bfsNodes.map((n) => n.id),
    edges: bfsEdges,
    start: "A",
  }),
};

// Statikus „fa vs. nem-fa” szemléltető ábra.
const treeExample: GraphSpec = {
  id: "tree-vs-not",
  title: "Fa: összefüggő és körmentes (m = n − 1)",
  caption:
    "5 csúcs, 4 él, körmentes és összefüggő — tehát fa. A levelek (1 fokú csúcsok) ki vannak emelve; minden legalább kétcsúcsú fában van legalább két levél.",
  nodes: [
    { id: "r", label: "r", x: 50, y: 16 },
    { id: "a", label: "a", x: 26, y: 48 },
    { id: "b", label: "b", x: 74, y: 48 },
    { id: "c", label: "c", x: 14, y: 82 },
    { id: "d", label: "d", x: 40, y: 82 },
  ],
  edges: [
    { from: "r", to: "a" },
    { from: "r", to: "b" },
    { from: "a", to: "c" },
    { from: "a", to: "d" },
  ],
  // Statikus kiemelés: levelek (b, c, d) frontier-színnel; a fa élei véglegesként.
  frontierNodes: ["b", "c", "d"],
};

export const topic02: Topic = {
  id: "02",
  number: 2,
  title: "Élszámbecslések, fák, feszítőfa, BFS",
  fullTitle:
    "Becslés összefüggő gráf, illetve körmentes gráf éleinek számára. Fa fogalma, fák egyszerű tulajdonságai. Feszítőfa fogalma, annak létezése. Szélességi bejárás (BFS), annak lépésszáma, BFS-fa.",
  status: "ready",

  oralOpening: `A felelet logikája: először a **fa definíciója**, utána az **élszám-tételek**.

Ezekből jön a **feszítőfa** fogalma és létezése.

Az algoritmikus rész a **BFS**: mit csinál, milyen fát ad, és mennyi a **lépésszáma**.`,

  definitions: [
    {
      term: "Fa",
      body: "Összefüggő és körmentes gráf.",
    },
    {
      term: "Levél",
      body: "1 fokú csúcs. Minden legalább kétcsúcsú fában van legalább két levél.",
    },
    {
      term: "Feszítőfa",
      body: [
        { kind: "text", value: "G olyan " },
        { kind: "math", value: "F" },
        { kind: "text", value: " részgráfja, amely fa és " },
        { kind: "math", value: "V(F)=V(G)" },
        { kind: "text", value: ": minden csúcs benne van, de csak " },
        { kind: "math", value: "n-1" },
        { kind: "text", value: " megfelelő éllel." },
      ],
    },
    {
      term: "BFS-fa",
      body: "A szélességi bejárás során azok az élek, amelyeken keresztül először elérünk egy-egy csúcsot. A BFS-fában a gyökértől mért távolság (élszámban) megegyezik a gráfbeli legrövidebb (élszám-) távolsággal.",
    },
  ],

  theorems: [
    {
      name: "Élszám-becslések",
      statement: [
        { kind: "text", value: "Legyen G " },
        { kind: "math", value: "n" },
        { kind: "text", value: " csúcsú, " },
        { kind: "math", value: "m" },
        { kind: "text", value: " élű. Ha G összefüggő, akkor " },
        { kind: "math", value: "m \\ge n-1" },
        { kind: "text", value: "; ha körmentes, akkor " },
        { kind: "math", value: "m \\le n-1" },
        { kind: "text", value: "; ha fa, akkor " },
        { kind: "math", value: "m = n-1" },
        { kind: "text", value: "." },
      ],
      formula: "G \\text{ fa} \\iff \\text{összefüggő és } m=n-1 \\iff \\text{körmentes és } m=n-1",
      intuition:
        "Élenként építve a gráfot: új él vagy két komponenst köt össze (komponensszám −1), vagy kört zár. Összefüggőséghez n−1 összekötés kell; körmentesnél sosem zárunk kört.",
      proofSketch: [
        "Indulj n csúcsból, 0 éllel: ekkor n komponens van.",
        "Minden hozzáadott él vagy csökkenti a komponensszámot eggyel (két különböző komponenst köt), vagy kört hoz létre (azonos komponensen belül).",
        [
          { kind: "text", value: "Összefüggőhöz " },
          { kind: "math", value: "n-1" },
          { kind: "text", value: " csökkentés kell, így " },
          { kind: "math", value: "m\\ge n-1" },
          { kind: "text", value: ". Körmentesnél kör-zárás nincs, így " },
          { kind: "math", value: "m\\le n-1" },
          { kind: "text", value: ". Fa esetén mindkettő, tehát " },
          { kind: "math", value: "m=n-1" },
          { kind: "text", value: "." },
        ],
      ],
    },
    {
      name: "Egyértelmű út fában",
      statement: "Fában bármely két csúcs között pontosan egy út vezet.",
      intuition:
        "Ha két különböző út lenne, az uniójuk kört adna — ez ellentmond a körmentességnek.",
    },
    {
      name: "Feszítőfa létezése",
      statement: "G-nek pontosan akkor van feszítőfája, ha G összefüggő.",
      proofSketch: [
        "Ha van feszítőfa, akkor az összefüggő részgráf minden csúcsot elér, tehát G összefüggő.",
        "Fordítva: indulj minden csúccsal és 0 éllel. Amíg több komponens van, az összefüggőség miatt van két komponenst összekötő G-beli él; vedd fel. Ez nem zár kört, és csökkenti a komponensszámot.",
        "A végén egyetlen, körmentes, összefüggő, minden csúcsot tartalmazó részgráf marad: feszítőfa.",
      ],
    },
    {
      name: "BFS és lépésszáma",
      statement: [
        { kind: "text", value: "A BFS egy sorral (FIFO) szintenként járja be a gráfot a startból. Szomszédsági listával a lépésszáma " },
        { kind: "math", value: "O(n+m)" },
        { kind: "text", value: "." },
      ],
      intuition:
        "Minden csúcsot egyszer veszünk ki a sorból, és minden élt (listában) konstansszor nézünk meg, ezért lineáris.",
    },
  ],

  graphs: [bfsGraph, treeExample],

  pitfalls: [
    {
      text: "A fa három jellemzése együtt jár, de bizonyításnál ügyelj: „összefüggő + m = n−1” ÉS „körmentes + m = n−1” külön-külön is fát ad.",
    },
    { text: "Feszítőfa csak összefüggő gráfban létezik; nem összefüggő gráfnak feszítőerdeje van." },
    {
      text: "A BFS-fa a legrövidebb élszám-távolságot adja (súlyozatlan eset) — nem keverendő a súlyozott legrövidebb úttal (az Dijkstra).",
    },
    { text: "Levél = 1 fokú csúcs; minden legalább kétcsúcsú fában legalább kettő van — a leghosszabb út két végpontja." },
  ],

  quiz: [
    {
      id: "02-q1",
      question: "Hány éle van egy n csúcsú fának, és miért?",
      answer:
        "Pontosan n − 1. Élenként építve: az első él után minden új él vagy összekötés (komponensszám −1), vagy kört zár; fában nincs kör, és összefüggő, így pontosan n − 1 összekötés történik.",
    },
    {
      id: "02-q2",
      question: "Miből következik, hogy fában bármely két csúcs között pontosan egy út van?",
      answer:
        "Az összefüggőségből van legalább egy út; ha kettő lenne, az uniójuk kört adna, ami ellentmond a körmentességnek. Tehát pontosan egy.",
    },
    {
      id: "02-q3",
      question: "Mikor létezik feszítőfa, és hogyan bizonyítjuk?",
      answer:
        "Pontosan akkor, ha a gráf összefüggő. Konstruktívan: 0 élből indulva, amíg több komponens van, veszünk fel egy két komponenst összekötő élt (nem zár kört, komponensszámot csökkent); a végén feszítőfát kapunk.",
    },
    {
      id: "02-q4",
      question: "Mi a BFS lépésszáma és mit ad a BFS-fa?",
      answer:
        "Szomszédsági listával O(n + m). A BFS-fa a startból minden csúcs felé a legrövidebb (élszám-) távolságot adja meg súlyozatlan gráfban.",
    },
    {
      id: "02-q5",
      question: "Miért szakítja szét egy fa bármely élének törlése a gráfot?",
      answer:
        "Mert fában két csúcs között pontosan egy út van; az adott él az egyetlen út egy szakasza, törlésével a két végpont közt megszűnik az összeköttetés, két komponens keletkezik.",
    },
  ],
};
