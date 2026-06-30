/*
 * Tétel-tartalom adatmodell.
 * Forrás-szerkezet: a docs/ kidolgozas_2.pdf tétel-felépítése
 * (szóbeli nyitás → definíciók → tételek → bizonyítás → buktatók → szúrópróba).
 *
 * Bővíthetőség: egy tétel = egy adatfájl a content/topics/ alatt,
 * regisztrálva a registry.ts-ben. A modulok NEM ismerik a konkrét tételeket.
 */

/** Soron belül és blokkban is renderelhető szöveg, LaTeX-darabokkal. */
export type RichText = string | RichSegment[];

export type RichSegment =
  | { kind: "text"; value: string }
  | { kind: "math"; value: string }; // inline LaTeX (KaTeX forrás)

export interface Definition {
  /** Pl. "Egyszerű gráf" */
  term: string;
  /** Magyarázat; tartalmazhat inline képletet. */
  body: RichText;
  /** Opcionális kiemelt, blokk-szintű LaTeX (pl. fő képlet). */
  formula?: string;
}

export interface Theorem {
  /** Pl. "Kézfogás-lemma" */
  name: string;
  /** A tétel pontos állítása. */
  statement: RichText;
  /** Opcionális kiemelt blokk-képlet. */
  formula?: string;
  /** Mit jelent intuitívan, mikor használható. */
  intuition?: RichText;
  /** Bizonyítás kulcslépései (közepes/jó jegyhez). */
  proofSketch?: RichText[];
}

export interface Pitfall {
  /** Tipikus vizsga-buktató, amire figyelni kell. */
  text: RichText;
}

export interface QuizQuestion {
  id: string;
  /** A szúrópróba-kérdés. */
  question: RichText;
  /** A felfedhető kulcspont / válaszvázlat. */
  answer: RichText;
}

/* ---- Gráf-vizualizáció ---- */

export interface GraphNode {
  id: string;
  label?: string;
  /** Kézi elrendezés a viewBox koordinátarendszerében (0–100 ajánlott). */
  x: number;
  y: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
  directed?: boolean;
}

/** Egy algoritmus-lépés állapota: mit emelünk ki és miért. */
export interface GraphStep {
  /** Rövid magyarázat a lépésről (StepPlayer mutatja). */
  explanation: string;
  /** Véglegesített csúcsok (indigo). */
  finalizedNodes?: string[];
  /** Épp vizsgált / frontier csúcsok (borostyán). */
  frontierNodes?: string[];
  /** Véglegesített élek (pl. BFS-fa, legrövidebb-út fa). */
  finalizedEdges?: { from: string; to: string }[];
  /** Épp relaxált / vizsgált él. */
  frontierEdges?: { from: string; to: string }[];
  /** Csúcscímkékre írt érték (pl. Dijkstra táv): id -> megjelenítendő szöveg. */
  nodeValues?: Record<string, string>;
  /**
   * Csúcsok színosztálya gráfszínezéshez: id -> 1..6 színindex. A megadott
   * csúcs a megfelelő palettaszínt kapja (felülírja a finalized/frontier
   * kiemelést). 0 vagy hiányzó = még színezetlen. Ha a spec-nek vannak
   * `intervals`-ei, ugyanez az index színezi a hozzá tartozó intervallum-sávot.
   */
  nodeColors?: Record<string, number>;
  /**
   * Élcímkékre írt érték (pl. folyam/kapacitás: "2/3"): irányított kulcs
   * `"from->to"` -> megjelenítendő szöveg. Ha megadott, felülírja az él
   * statikus `weight` címkéjét az adott lépésben.
   */
  edgeValues?: Record<string, string>;
}

export interface GraphSpec {
  /** Egyedi az adott tételen belül. */
  id: string;
  /** Cím az ábra fölé. */
  title?: string;
  caption?: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
  /**
   * Ha megadott: léptethető algoritmus-vizualizáció.
   * Ha hiányzik: statikus ábra (a fenti kiemelés-mezők a nodes/edges alapból).
   */
  steps?: GraphStep[];
  /** Statikus ábra kezdeti kiemelései (steps nélkül). */
  finalizedNodes?: string[];
  frontierNodes?: string[];
  /**
   * Intervallum-reprezentáció (intervallumgráfokhoz). Ha megadott, a gráf ALATT
   * megjelenik egy számegyenes-sáv, amelyen minden csúcs egy [start, end] zárt
   * intervallumként látszik. A `nodeColors` (lépésenként) ezeket a sávokat is
   * színezi, így a metszés ↔ szomszédosság összefüggés láthatóvá válik.
   */
  intervals?: GraphInterval[];
}

/** Egy csúcshoz tartozó zárt intervallum az intervallum-sávon. */
export interface GraphInterval {
  /** Melyik csúcs (GraphNode.id) intervalluma. */
  node: string;
  /** Bal végpont a számegyenesen. */
  start: number;
  /** Jobb végpont a számegyenesen. */
  end: number;
}

/* ---- Tétel ---- */

export type TopicStatus = "ready" | "planned";

export interface Topic {
  /** Stabil azonosító, pl. "01". */
  id: string;
  /** Sorszám a tételsorban. */
  number: number;
  /** Rövid cím. */
  title: string;
  /** Hosszabb cím / a tételsor szövege. */
  fullTitle?: string;
  status: TopicStatus;

  /** Hogyan kezdd a szóbeli feleletet. */
  oralOpening?: RichText;
  definitions?: Definition[];
  theorems?: Theorem[];
  pitfalls?: Pitfall[];
  /** Szúrópróba-kérdések — ezeket használja a Gyakorlás modul is. */
  quiz?: QuizQuestion[];
  /** Gráf-vizualizációk (a Tanulás nézet ágyazza be). */
  graphs?: GraphSpec[];
}
