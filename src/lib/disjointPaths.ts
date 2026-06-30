/*
 * Éldiszjunkt utak kereső lépés-generátor — tiszta függvény, UI nélkül.
 * A 10.1. Lemma / 10.3. Tétel gondolatmenetét szemlélteti: ismételten
 * keresünk egy s→t utat a még szabad éleken (BFS-sel), „lefoglaljuk”,
 * majd ezeket az éleket eltávolítjuk és újra keresünk. Amikor már nincs
 * több s→t út a szabad éleken, a megtalált utak száma = λ_G(s,t).
 * Kimenet: GraphStep[] a StepPlayer/GraphCanvas számára.
 */
import type { GraphEdge, GraphStep } from "../content/types";

interface DisjointInput {
  nodeIds: string[];
  edges: GraphEdge[];
  start: string;
  target: string;
}

/** BFS a szabad (még le nem foglalt) irányított éleken; visszaadja az utat csúcslistaként. */
function bfsPath(
  edges: GraphEdge[],
  used: Set<number>,
  start: string,
  target: string,
): { nodes: string[]; edgeIdx: number[] } | null {
  const prev = new Map<string, { node: string; idx: number }>();
  const seen = new Set<string>([start]);
  const queue = [start];
  while (queue.length) {
    const u = queue.shift() as string;
    if (u === target) break;
    edges.forEach((e, i) => {
      if (used.has(i)) return;
      if (e.from !== u || seen.has(e.to)) return;
      seen.add(e.to);
      prev.set(e.to, { node: u, idx: i });
      queue.push(e.to);
    });
  }
  if (!seen.has(target)) return null;
  const nodes: string[] = [];
  const edgeIdx: number[] = [];
  let cur = target;
  while (cur !== start) {
    const p = prev.get(cur);
    if (!p) return null;
    nodes.unshift(cur);
    edgeIdx.unshift(p.idx);
    cur = p.node;
  }
  nodes.unshift(start);
  return { nodes, edgeIdx };
}

export function disjointPathSteps(input: DisjointInput): GraphStep[] {
  const { nodeIds, edges, start, target } = input;
  const used = new Set<number>(); // lefoglalt élek indexei
  const locked: { from: string; to: string }[] = [];
  const palette = ["①", "②", "③", "④", "⑤"];
  const steps: GraphStep[] = [];

  steps.push({
    explanation: `Kezdés: minden él szabad. Keresünk egy ${start}→${target} utat a szabad éleken (BFS); ha találunk, „lefoglaljuk”, majd ezeket az éleket kivesszük és újra keresünk.`,
    finalizedNodes: [],
  });

  let found = 0;
  while (true) {
    const path = bfsPath(edges, used, start, target);
    if (!path) break;
    found++;

    // Az épp megtalált út kiemelése (frontier).
    const pathEdges = path.edgeIdx.map((i) => ({
      from: edges[i].from,
      to: edges[i].to,
    }));
    steps.push({
      explanation: `${palette[found - 1] ?? found + "."} út megtalálva: ${path.nodes.join(" → ")}. Ez éldiszjunkt az eddigiektől, mert csak szabad éleket használ.`,
      finalizedEdges: [...locked],
      frontierEdges: pathEdges,
      frontierNodes: path.nodes,
    });

    // Lefoglalás: az út élei véglegesek lesznek.
    for (const i of path.edgeIdx) used.add(i);
    locked.push(...pathEdges);
    steps.push({
      explanation: `Az út éleit lefoglaltuk (összesen ${found} éldiszjunkt út). Ezek már nem használhatók újra; keressünk további ${start}→${target} utat.`,
      finalizedEdges: [...locked],
    });
  }

  steps.push({
    explanation: `Nincs több ${start}→${target} út a szabad éleken. Tehát λ_G(${start}, ${target}) = ${found}: ennyi éldiszjunkt út létezik, több nem. (A „beragadás” egyúttal egy ${found} élű, az utakat lefogó vágást is kijelöl.)`,
    finalizedEdges: [...locked],
    finalizedNodes: [...nodeIds],
  });

  return steps;
}
