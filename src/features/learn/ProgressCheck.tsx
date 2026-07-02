import type { Status } from "../../lib/useProgress";

/**
 * Elem-szintű, 3-állapotú megértés-jelölő gomb.
 * Állapotok: untouched (undefined) → known → unsure → untouched.
 *
 * A gombot a definíció/tétel/buktató fejsorába tesszük — NEM a
 * `data-scroll-anchor`-t hordozó elem szerkezetét bontva, hogy a
 * nézetváltás scroll-őrzése és a horgony-lekérdezések sértetlenek maradjanak.
 */

const LABELS: Record<"untouched" | Status, string> = {
  untouched: "Még nem jelölt — kattints, ha érted",
  known: "Értem — kattints a „bizonytalan” állapothoz",
  unsure: "Bizonytalan — kattints a jelölés törléséhez",
};

const GLYPH: Record<"untouched" | Status, string> = {
  untouched: "",
  known: "✓",
  unsure: "~",
};

export function ProgressCheck({
  status,
  onCycle,
}: {
  status: Status | undefined;
  onCycle: () => void;
}) {
  const key = status ?? "untouched";
  return (
    <button
      type="button"
      className={`progress-check progress-check--${key}`}
      aria-label={LABELS[key]}
      title={LABELS[key]}
      aria-pressed={status !== undefined}
      onClick={(e) => {
        // Ne indítson el semmilyen szülő-navigációt/scrollt.
        e.preventDefault();
        e.stopPropagation();
        onCycle();
      }}
    >
      <span className="progress-check__glyph" aria-hidden="true">
        {GLYPH[key]}
      </span>
    </button>
  );
}
