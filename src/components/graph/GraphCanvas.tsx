import type {
  GraphSpec,
  GraphStep,
  GraphInterval,
  GraphNode,
} from "../../content/types";
import { RichTextView } from "../math";
import "./graph.css";

interface GraphCanvasProps {
  spec: GraphSpec;
  /** Aktuális algoritmus-lépés (ha léptethető). Statikusnál elhagyható. */
  step?: GraphStep;
}

const R = 4.2; // csúcs sugár a 100×100 viewBox-ban

function edgeKey(a: string, b: string) {
  return [a, b].sort().join("~");
}

/** 1..6 színindex → CSS-változó. 0/undefined = nincs színezés. */
function colorVar(idx: number | undefined): string | undefined {
  if (!idx || idx < 1) return undefined;
  return `var(--c-color-${((idx - 1) % 6) + 1})`;
}

export function GraphCanvas({ spec, step }: GraphCanvasProps) {
  const pos = new Map(spec.nodes.map((n) => [n.id, n]));

  // Kiemelés-állapot a lépésből, fallback a spec statikus mezőire.
  const finalizedNodes = new Set(step?.finalizedNodes ?? spec.finalizedNodes ?? []);
  const frontierNodes = new Set(step?.frontierNodes ?? spec.frontierNodes ?? []);
  const nodeValues = step?.nodeValues ?? {};
  const nodeColors = step?.nodeColors ?? {};

  const finalizedEdges = new Set(
    (step?.finalizedEdges ?? []).map((e) => edgeKey(e.from, e.to)),
  );
  const frontierEdges = new Set(
    (step?.frontierEdges ?? []).map((e) => edgeKey(e.from, e.to)),
  );
  const edgeValues = step?.edgeValues ?? {};

  const anyDirected = spec.edges.some((e) => e.directed);

  return (
    <figure className="graph">
      {spec.title && (
        <figcaption className="graph__title">
          <RichTextView value={spec.title} autoGlossary={false} />
        </figcaption>
      )}
      <svg
        className="graph__svg"
        viewBox="0 0 100 100"
        role="img"
        aria-label={spec.caption ?? spec.title ?? "Gráf-ábra"}
      >
        {anyDirected && (
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" className="graph__arrowhead" />
            </marker>
          </defs>
        )}

        {/* Élek */}
        {spec.edges.map((e, i) => {
          const a = pos.get(e.from);
          const b = pos.get(e.to);
          if (!a || !b) return null;
          const k = edgeKey(e.from, e.to);
          const state = finalizedEdges.has(k)
            ? "finalized"
            : frontierEdges.has(k)
              ? "frontier"
              : "default";

          // Az él végét a csúcs széléig húzzuk (nyíl miatt).
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;
          const x2 = b.x - ux * R;
          const y2 = b.y - uy * R;
          const mx = (a.x + x2) / 2;
          const my = (a.y + y2) / 2;

          return (
            <g key={i} className={`graph__edge graph__edge--${state}`}>
              <line
                x1={a.x}
                y1={a.y}
                x2={x2}
                y2={y2}
                markerEnd={e.directed ? "url(#arrow)" : undefined}
              />
              {(() => {
                const label = edgeValues[`${e.from}->${e.to}`];
                const text = label ?? (e.weight != null ? String(e.weight) : null);
                if (text == null) return null;
                // Az élre merőleges kis eltolás, hogy a címke ne fedje a vonalat.
                const nx = -uy;
                const ny = ux;
                return (
                  <text
                    className={`graph__weight${label != null ? " graph__weight--flow" : ""}`}
                    x={mx + nx * 2.6}
                    y={my + ny * 2.6}
                    dy="1"
                  >
                    {text}
                  </text>
                );
              })()}
            </g>
          );
        })}

        {/* Csúcsok */}
        {spec.nodes.map((n) => {
          const fill = colorVar(nodeColors[n.id]);
          const state = fill
            ? "colored"
            : finalizedNodes.has(n.id)
              ? "finalized"
              : frontierNodes.has(n.id)
                ? "frontier"
                : "default";
          const value = nodeValues[n.id];
          return (
            <g key={n.id} className={`graph__node graph__node--${state}`}>
              <circle
                cx={n.x}
                cy={n.y}
                r={R}
                style={fill ? { fill, stroke: fill } : undefined}
              />
              <text className="graph__node-label" x={n.x} y={n.y} dy="0.04">
                {n.label ?? n.id}
              </text>
              {value !== undefined && value !== "" && (
                <text className="graph__node-value" x={n.x} y={n.y - R - 1.6}>
                  {value}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {spec.intervals && spec.intervals.length > 0 && (
        <IntervalStrip
          intervals={spec.intervals}
          nodes={spec.nodes}
          nodeColors={nodeColors}
        />
      )}

      {spec.caption && (
        <figcaption className="graph__caption">
          <RichTextView value={spec.caption} />
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Intervallum-sáv: minden csúcs egy [start, end] zárt intervallum a közös
 * számegyenesen. A nodeColors itt is színez, így a mohó intervallum-színezés
 * lépésről lépésre követhető, és a metszés ⟺ szomszédosság vizuálisan adott.
 */
function IntervalStrip({
  intervals,
  nodes,
  nodeColors,
}: {
  intervals: GraphInterval[];
  nodes: GraphNode[];
  nodeColors: Record<string, number>;
}) {
  const labelOf = new Map(nodes.map((n) => [n.id, n.label ?? n.id]));
  const min = Math.min(...intervals.map((iv) => iv.start));
  const max = Math.max(...intervals.map((iv) => iv.end));
  const span = max - min || 1;
  // Egész tengely-osztások a [min, max] tartományban.
  const ticks: number[] = [];
  for (let t = Math.ceil(min); t <= Math.floor(max); t++) ticks.push(t);

  const pct = (v: number) => ((v - min) / span) * 100;

  return (
    <div className="interval-strip" aria-hidden="true">
      <div className="interval-strip__rows">
        {intervals.map((iv) => {
          const idx = nodeColors[iv.node];
          const fill = idx && idx >= 1 ? `var(--c-color-${((idx - 1) % 6) + 1})` : undefined;
          return (
            <div className="interval-strip__row" key={iv.node}>
              <span className="interval-strip__name">{labelOf.get(iv.node) ?? iv.node}</span>
              <div className="interval-strip__track">
                <span
                  className={`interval-strip__bar${fill ? " is-colored" : ""}`}
                  style={{
                    left: `${pct(iv.start)}%`,
                    width: `${pct(iv.end) - pct(iv.start)}%`,
                    ...(fill ? { background: fill, borderColor: fill } : {}),
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="interval-strip__axis">
        {ticks.map((t) => (
          <span
            className="interval-strip__tick"
            key={t}
            style={{ left: `${pct(t)}%` }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
