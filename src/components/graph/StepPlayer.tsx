import { useState } from "react";
import type { GraphSpec } from "../../content/types";
import { GraphCanvas } from "./GraphCanvas";
import { Button } from "../ui";
import { RichTextView } from "../math";
import "./step-player.css";

/**
 * Léptethető algoritmus-vizualizáció. A spec.steps tömbjén lépked
 * előre / vissza / reset, és mutatja az aktuális lépés magyarázatát.
 * Ha a spec-nek nincs steps mezője, statikus ábraként esik vissza.
 */
export function StepPlayer({ spec }: { spec: GraphSpec }) {
  const steps = spec.steps ?? [];
  const [i, setI] = useState(0);

  if (steps.length === 0) {
    return <GraphCanvas spec={spec} />;
  }

  const atStart = i === 0;
  const atEnd = i === steps.length - 1;
  const step = steps[i];

  return (
    <div className="step-player">
      <GraphCanvas spec={spec} step={step} />

      <div className="step-player__bar">
        <div className="step-player__controls">
          <Button
            variant="ghost"
            onClick={() => setI(0)}
            disabled={atStart}
            aria-label="Vissza az elejére"
          >
            ⏮
          </Button>
          <Button
            variant="secondary"
            onClick={() => setI((n) => Math.max(0, n - 1))}
            disabled={atStart}
          >
            ← Vissza
          </Button>
          <Button
            variant="primary"
            onClick={() => setI((n) => Math.min(steps.length - 1, n + 1))}
            disabled={atEnd}
          >
            Következő →
          </Button>
        </div>
        <span className="step-player__counter">
          {i + 1} / {steps.length}
        </span>
      </div>

      <p className="step-player__explanation" aria-live="polite">
        <RichTextView value={step.explanation} />
      </p>
    </div>
  );
}
