/*
 * Dijkstra lépés-generátor — tiszta függvény, UI nélkül.
 * Kimenet: GraphStep[] sorozat a StepPlayer/GraphCanvas számára.
 */
import type { GraphEdge, GraphStep } from "../content/types";

interface DijkstraInput {
  nodeIds: string[];
  edges: GraphEdge[];
  start: string;
}

/** Szomszédsági lista felépítése (irányítatlan élt mindkét irányban). */
function buildAdjacency(nodeIds: string[], edges: GraphEdge[]) {
  const adj = new Map<string, { to: string; w: number }[]>();
  for (const id of nodeIds) adj.set(id, []);
  for (const e of edges) {
    const w = e.weight ?? 1;
    adj.get(e.from)?.push({ to: e.to, w });
    if (!e.directed) adj.get(e.to)?.push({ to: e.from, w });
  }
  return adj;
}

function fmt(d: number): string {
  return d === Infinity ? "∞" : String(d);
}

export function dijkstraSteps(input: DijkstraInput): GraphStep[] {
  const { nodeIds, edges, start } = input;
  const adj = buildAdjacency(nodeIds, edges);

  const dist = new Map<string, number>();
  const prev = new Map<string, string | null>();
  for (const id of nodeIds) {
    dist.set(id, Infinity);
    prev.set(id, null);
  }
  dist.set(start, 0);

  const finalized = new Set<string>();
  const steps: GraphStep[] = [];

  const values = () => {
    const v: Record<string, string> = {};
    for (const id of nodeIds) v[id] = fmt(dist.get(id) ?? Infinity);
    return v;
  };
  const treeEdges = () =>
    nodeIds
      .filter((id) => prev.get(id) != null && finalized.has(id))
      .map((id) => ({ from: prev.get(id) as string, to: id }));

  steps.push({
    explanation: `Kezdés: táv(${start}) = 0, minden más csúcs távolsága ∞. A véglegesített halmaz (S) üres.`,
    finalizedNodes: [],
    nodeValues: values(),
  });

  while (finalized.size < nodeIds.length) {
    // Legkisebb távolságú nem véglegesített csúcs.
    let u: string | null = null;
    let best = Infinity;
    for (const id of nodeIds) {
      if (finalized.has(id)) continue;
      const d = dist.get(id) ?? Infinity;
      if (d < best) {
        best = d;
        u = id;
      }
    }
    if (u === null || best === Infinity) break; // a maradék elérhetetlen

    finalized.add(u);
    steps.push({
      explanation: `A legkisebb ideiglenes távolságú csúcs ${u} (táv = ${fmt(best)}). Véglegesítjük: bekerül S-be.`,
      finalizedNodes: [...finalized],
      frontierNodes: [u],
      finalizedEdges: treeEdges(),
      nodeValues: values(),
    });

    // Élek relaxálása u-ból.
    for (const { to, w } of adj.get(u) ?? []) {
      if (finalized.has(to)) continue;
      const nd = (dist.get(u) ?? Infinity) + w;
      if (nd < (dist.get(to) ?? Infinity)) {
        dist.set(to, nd);
        prev.set(to, u);
        steps.push({
          explanation: `Relaxálás: ${u} → ${to} javít, táv(${to}) = ${fmt(nd)}.`,
          finalizedNodes: [...finalized],
          frontierEdges: [{ from: u, to }],
          finalizedEdges: treeEdges(),
          nodeValues: values(),
        });
      }
    }
  }

  steps.push({
    explanation: "Kész: minden elérhető csúcs távolsága végleges. A kiemelt élek adják a legrövidebb-út fát.",
    finalizedNodes: [...finalized],
    finalizedEdges: treeEdges(),
    nodeValues: values(),
  });

  return steps;
}
