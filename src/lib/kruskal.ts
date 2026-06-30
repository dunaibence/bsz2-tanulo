/*
 * Kruskal lépés-generátor — tiszta függvény, UI nélkül.
 * A mohó algoritmus az éleket súly szerint növekvő sorrendben vizsgálja,
 * és egy élt akkor vesz be, ha a két végpontja KÜLÖNBÖZŐ komponensben van
 * (különben kört zárna). Kimenet: GraphStep[] a StepPlayer/GraphCanvas számára.
 */
import type { GraphEdge, GraphStep } from "../content/types";

interface KruskalInput {
  nodeIds: string[];
  edges: GraphEdge[];
}

export function kruskalSteps(input: KruskalInput): GraphStep[] {
  const { nodeIds, edges } = input;

  // Komponens-azonosító csúcsonként (a jegyzet C(v) megoldása).
  const comp = new Map<string, string>();
  for (const id of nodeIds) comp.set(id, id);

  // Élek súly szerint növekvő sorrendben (stabil, megegyezik a jegyzet menetével).
  const sorted = [...edges].sort((a, b) => (a.weight ?? 1) - (b.weight ?? 1));

  const tree: { from: string; to: string }[] = [];
  const steps: GraphStep[] = [];
  let total = 0;

  steps.push({
    explanation:
      "Kezdés: minden csúcs külön komponens, az F élhalmaza üres. Az éleket súly szerint növekvő sorrendben vizsgáljuk.",
    finalizedNodes: [],
  });

  for (const e of sorted) {
    const w = e.weight ?? 1;
    const sameComp = comp.get(e.from) === comp.get(e.to);
    if (sameComp) {
      // Kört zárna → eldobjuk.
      steps.push({
        explanation: `Vizsgáljuk: {${e.from}, ${e.to}} (súly ${w}). A két végpont MÁR azonos komponensben van → kört zárna, ezért kihagyjuk.`,
        frontierEdges: [{ from: e.from, to: e.to }],
        finalizedEdges: [...tree],
      });
    } else {
      // Bevesszük: egyesítjük a két komponenst.
      tree.push({ from: e.from, to: e.to });
      total += w;
      const oldId = comp.get(e.to) as string;
      const newId = comp.get(e.from) as string;
      for (const id of nodeIds) if (comp.get(id) === oldId) comp.set(id, newId);

      steps.push({
        explanation: `Vizsgáljuk: {${e.from}, ${e.to}} (súly ${w}). Különböző komponensek → BEVESSZÜK. Eddigi összsúly: ${total}.`,
        frontierEdges: [{ from: e.from, to: e.to }],
        finalizedEdges: [...tree],
      });
    }

    if (tree.length === nodeIds.length - 1) break; // kész a feszítőfa
  }

  steps.push({
    explanation: `Kész: ${tree.length} él (= n − 1) alkotja a minimális összsúlyú feszítőfát. Összsúly: ${total}.`,
    finalizedEdges: [...tree],
    finalizedNodes: [...nodeIds],
  });

  return steps;
}
