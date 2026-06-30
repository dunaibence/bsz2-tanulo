/*
 * Edmonds–Karp maximális folyam lépés-generátor — tiszta függvény, UI nélkül.
 * A 8. tétel javítóutas algoritmusát szemlélteti:
 *   - minden eredeti élen él-címkeként mutatjuk az aktuális f/c értéket,
 *   - a BFS-sel talált javítóutat (legrövidebb, legkevesebb élű) kiemeljük,
 *   - a javítás után frissítjük a folyamot,
 *   - a leálláskor megmutatjuk a maradékhálózatban elérhető X halmazt
 *     (minimális vágás), és hogy m_f = c(X).
 *
 * A maradékhálózatot a szokásos módon kezeljük: minden e=(u,v) eredeti élhez
 * van egy fordított párél is, ezek folyam-/kapacitás-könyvelése egymást
 * kiegészíti (a fordított él kapacitása 0, de a rajta lévő "folyam" az
 * eredeti él folyamának visszavonását jelenti). A megjelenítésben mindig az
 * eredeti él f/c címkéjét mutatjuk.
 *
 * Kimenet: GraphStep[] a StepPlayer/GraphCanvas számára.
 */
import type { GraphEdge, GraphStep } from "../content/types";

interface MaxFlowInput {
  nodeIds: string[];
  /** Irányított, kapacitásos élek (weight = kapacitás). */
  edges: GraphEdge[];
  start: string;
  target: string;
  /**
   * Ha megadott: a javítóutakat NEM BFS-sel keressük, hanem ezeket a
   * (csúcslistaként megadott) utakat járjuk be sorban. Ezzel szándékosan
   * „rossz” első út is bemutatható, hogy lássuk a visszaél (residual)
   * szerepét. A maradékkapacitások így is helyesen frissülnek.
   */
  forcedPaths?: string[][];
}

interface ResidualEdge {
  to: string;
  cap: number;
  flow: number;
  /** Index az `edges` tömbben, ha eredeti él; null, ha fordított (segéd) él. */
  origIdx: number | null;
  /** A párél indexe a residual listában (a `res.get(to)` tömbben). */
  twin: number;
}

/** Az eredeti élek f/c címkéi: "from->to" -> "f/c". */
function edgeLabels(
  edges: GraphEdge[],
  flow: number[],
): Record<string, string> {
  const out: Record<string, string> = {};
  edges.forEach((e, i) => {
    out[`${e.from}->${e.to}`] = `${flow[i]}/${e.weight ?? 0}`;
  });
  return out;
}

/** Pozitív folyamot szállító eredeti élek (vastag indigo kiemeléshez). */
function positiveEdges(edges: GraphEdge[], flow: number[]) {
  const out: { from: string; to: string }[] = [];
  edges.forEach((e, i) => {
    if (flow[i] > 0) out.push({ from: e.from, to: e.to });
  });
  return out;
}

export function maxFlowSteps(input: MaxFlowInput): GraphStep[] {
  const { nodeIds, edges, start, target } = input;

  // Maradékhálózat felépítése: minden élhez előre- és visszaél.
  const res = new Map<string, ResidualEdge[]>();
  for (const id of nodeIds) res.set(id, []);
  edges.forEach((e, i) => {
    const u = e.from;
    const v = e.to;
    const cap = e.weight ?? 0;
    const fwdList = res.get(u)!;
    const bwdList = res.get(v)!;
    const fwdIdx = fwdList.length;
    const bwdIdx = bwdList.length;
    fwdList.push({ to: v, cap, flow: 0, origIdx: i, twin: bwdIdx });
    bwdList.push({ to: u, cap: 0, flow: 0, origIdx: null, twin: fwdIdx });
  });

  // Az eredeti élek aktuális folyama (megjelenítéshez).
  const flow = new Array(edges.length).fill(0);

  const steps: GraphStep[] = [];

  steps.push({
    explanation: `Kezdés: minden élen f = 0 (a címke f/c, vagyis folyam/kapacitás). Keresünk egy ${start}→${target} javítóutat a maradékhálózatban BFS-sel (a legkevesebb élű utat — ez az Edmonds–Karp szabály).`,
    edgeValues: edgeLabels(edges, flow),
    finalizedNodes: [start, target],
  });

  let total = 0;
  let round = 0;

  // Egy konkrét (csúcslistaként adott) út residual-él referenciákká alakítása.
  function pathToAugment(
    path: string[],
  ): { nodes: string[]; resEdges: { u: string; idx: number }[] } | null {
    const resEdges: { u: string; idx: number }[] = [];
    for (let i = 0; i + 1 < path.length; i++) {
      const u = path[i];
      const v = path[i + 1];
      const list = res.get(u);
      if (!list) return null;
      const idx = list.findIndex((re) => re.to === v && re.cap - re.flow > 0);
      if (idx < 0) return null; // ezen az úton már nincs maradékkapacitás
      resEdges.push({ u, idx });
    }
    return { nodes: path, resEdges };
  }

  // BFS a maradékhálózaton: visszaadja a javítóutat residual-él referenciákkal.
  function bfsAugment():
    | { nodes: string[]; resEdges: { u: string; idx: number }[] }
    | null {
    const prev = new Map<string, { u: string; idx: number }>();
    const seen = new Set<string>([start]);
    const queue = [start];
    while (queue.length) {
      const u = queue.shift()!;
      if (u === target) break;
      const list = res.get(u)!;
      list.forEach((re, idx) => {
        const residual = re.cap - re.flow;
        if (residual > 0 && !seen.has(re.to)) {
          seen.add(re.to);
          prev.set(re.to, { u, idx });
          queue.push(re.to);
        }
      });
    }
    if (!seen.has(target)) return null;
    const nodes: string[] = [];
    const resEdges: { u: string; idx: number }[] = [];
    let cur = target;
    while (cur !== start) {
      const p = prev.get(cur)!;
      nodes.unshift(cur);
      resEdges.unshift(p);
      cur = p.u;
    }
    nodes.unshift(start);
    return { nodes, resEdges };
  }

  const forced = input.forcedPaths;
  let forcedIdx = 0;

  while (true) {
    let aug: { nodes: string[]; resEdges: { u: string; idx: number }[] } | null;
    if (forced) {
      // A megadott utakat próbáljuk sorban; az elhasználódottakat átugorjuk.
      aug = null;
      while (forcedIdx < forced.length) {
        const candidate = pathToAugment(forced[forcedIdx]);
        forcedIdx++;
        if (candidate) {
          aug = candidate;
          break;
        }
      }
    } else {
      aug = bfsAugment();
    }
    if (!aug) break;
    round++;

    // Szűk keresztmetszet (a javítás mértéke) a maradékkapacitások minimuma.
    let delta = Infinity;
    const usesBackEdge = aug.resEdges.some(({ u, idx }) => res.get(u)![idx].origIdx === null);
    for (const { u, idx } of aug.resEdges) {
      const re = res.get(u)![idx];
      delta = Math.min(delta, re.cap - re.flow);
    }

    // A javítóút éleinek kiemelése (frontier). A fordított (vissza)éleknél is
    // az eredeti él kulcsát használjuk, így a vonal helyesen villan.
    const pathFrontier = aug.resEdges.map(({ u, idx }) => {
      const re = res.get(u)![idx];
      if (re.origIdx !== null) return { from: u, to: re.to };
      // visszaél: az eredeti él fordítottja
      return { from: re.to, to: u };
    });

    steps.push({
      explanation:
        `${round}. javítóút: ${aug.nodes.join(" → ")}. ` +
        `A szűk keresztmetszet δ = ${delta} (a legkisebb maradékkapacitás az úton).` +
        (usesBackEdge
          ? " Figyelem: ez az út VISSZAÉLT is használ — vagyis egy korábbi folyam egy részét visszavonjuk és máshová irányítjuk."
          : ""),
      edgeValues: edgeLabels(edges, flow),
      finalizedEdges: positiveEdges(edges, flow),
      frontierEdges: pathFrontier,
      frontierNodes: aug.nodes,
    });

    // Folyam módosítása: előreélen +δ, párélen −δ.
    for (const { u, idx } of aug.resEdges) {
      const re = res.get(u)![idx];
      re.flow += delta;
      const twin = res.get(re.to)![re.twin];
      twin.flow -= delta;
      if (re.origIdx !== null) flow[re.origIdx] += delta;
      else if (twin.origIdx !== null) flow[twin.origIdx] -= delta;
    }
    total += delta;

    steps.push({
      explanation:
        `Javítás kész: a folyam értéke most m_f = ${total}. ` +
        `Az út élein f-et δ = ${delta}-val növeltük (visszaélen csökkentettük). Keresünk újabb ${start}→${target} javítóutat.`,
      edgeValues: edgeLabels(edges, flow),
      finalizedEdges: positiveEdges(edges, flow),
    });
  }

  // Leállás: a maradékhálózatban s-ből elérhető csúcsok = X minimális vágás.
  const reach = new Set<string>([start]);
  const queue = [start];
  while (queue.length) {
    const u = queue.shift()!;
    for (const re of res.get(u)!) {
      if (re.cap - re.flow > 0 && !reach.has(re.to)) {
        reach.add(re.to);
        queue.push(re.to);
      }
    }
  }
  // A vágás kapacitása: X-ből kilépő eredeti élek kapacitásösszege.
  let cutCap = 0;
  const cutEdges: { from: string; to: string }[] = [];
  edges.forEach((e, i) => {
    if (reach.has(e.from) && !reach.has(e.to)) {
      cutCap += e.weight ?? 0;
      cutEdges.push({ from: e.from, to: e.to });
    }
    void i;
  });

  steps.push({
    explanation:
      `Nincs több ${start}→${target} javítóút → az algoritmus megáll. ` +
      `Legyen X a maradékhálózatban ${start}-ből elérhető csúcsok halmaza: X = {${[...reach].join(", ")}} (kiemelve). ` +
      `Az X-ből kilépő élek mind telítettek, ezért m_f = c(X) = ${cutCap}. ` +
      `Ez a Ford–Fulkerson tétel: a maximális folyam (${total}) = a minimális vágás kapacitása (${cutCap}).`,
    edgeValues: edgeLabels(edges, flow),
    finalizedEdges: positiveEdges(edges, flow),
    frontierEdges: cutEdges,
    frontierNodes: [...reach],
  });

  return steps;
}
