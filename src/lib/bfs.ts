/*
 * BFS lépés-generátor — tiszta függvény.
 * A BFS-fa élei és a szintek fokozatosan emelődnek ki.
 */
import type { GraphEdge, GraphStep } from "../content/types";

interface BfsInput {
  nodeIds: string[];
  edges: GraphEdge[];
  start: string;
}

function buildAdjacency(nodeIds: string[], edges: GraphEdge[]) {
  const adj = new Map<string, string[]>();
  for (const id of nodeIds) adj.set(id, []);
  for (const e of edges) {
    adj.get(e.from)?.push(e.to);
    if (!e.directed) adj.get(e.to)?.push(e.from);
  }
  return adj;
}

export function bfsSteps(input: BfsInput): GraphStep[] {
  const { nodeIds, edges, start } = input;
  const adj = buildAdjacency(nodeIds, edges);

  const level = new Map<string, number>();
  const prev = new Map<string, string | null>();
  const visited = new Set<string>();
  const treeEdges: { from: string; to: string }[] = [];
  const steps: GraphStep[] = [];

  const queue: string[] = [start];
  visited.add(start);
  level.set(start, 0);
  prev.set(start, null);

  const values = () => {
    const v: Record<string, string> = {};
    for (const id of nodeIds) {
      v[id] = level.has(id) ? String(level.get(id)) : "";
    }
    return v;
  };

  steps.push({
    explanation: `Kezdés: a ${start} csúcsból indulunk, szintje 0. Bekerül a sorba.`,
    finalizedNodes: [start],
    frontierNodes: [start],
    nodeValues: values(),
  });

  while (queue.length > 0) {
    const u = queue.shift() as string;
    steps.push({
      explanation: `Kivesszük ${u}-t a sorból (szint ${level.get(u)}). Megnézzük a szomszédait.`,
      finalizedNodes: [...visited],
      frontierNodes: [u],
      finalizedEdges: [...treeEdges],
      nodeValues: values(),
    });

    for (const to of adj.get(u) ?? []) {
      if (!visited.has(to)) {
        visited.add(to);
        level.set(to, (level.get(u) ?? 0) + 1);
        prev.set(to, u);
        treeEdges.push({ from: u, to });
        queue.push(to);
        steps.push({
          explanation: `${to} még nem látott: szintje ${level.get(to)}, BFS-fa él ${u} → ${to}. Sorba kerül.`,
          finalizedNodes: [...visited],
          frontierNodes: [to],
          frontierEdges: [{ from: u, to }],
          finalizedEdges: [...treeEdges],
          nodeValues: values(),
        });
      }
    }
  }

  steps.push({
    explanation: "Kész: minden elérhető csúcsot bejártunk. A kiemelt élek alkotják a BFS-fát, a számok a szinteket jelölik.",
    finalizedNodes: [...visited],
    finalizedEdges: [...treeEdges],
    nodeValues: values(),
  });

  return steps;
}
