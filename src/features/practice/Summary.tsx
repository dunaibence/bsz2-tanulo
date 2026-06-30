import { Link } from "react-router-dom";
import { Card, Button } from "../../components/ui";

export function Summary({
  total,
  known,
  missedCount,
  onRetryMissed,
  onRestart,
  onExit,
}: {
  total: number;
  known: number;
  missedCount: number;
  onRetryMissed?: () => void;
  onRestart: () => void;
  onExit: () => void;
}) {
  const pct = total > 0 ? Math.round((known / total) * 100) : 0;

  return (
    <Card className="summary">
      <p className="eyebrow">Kör vége</p>
      <h1 className="summary__score">
        {known} / {total} <span className="summary__pct">({pct}%)</span>
      </h1>
      <p className="prose summary__line">
        {missedCount === 0
          ? "Minden kérdést tudtál — szép munka!"
          : `${missedCount} kérdést jelöltél „nem tudtam"-ra. Érdemes célzottan átismételni.`}
      </p>

      <div className="summary__actions">
        {onRetryMissed && (
          <Button variant="primary" onClick={onRetryMissed}>
            Nem tudottak ismétlése ({missedCount})
          </Button>
        )}
        <Button variant="secondary" onClick={onRestart}>
          Újra az egész kör
        </Button>
        <Button variant="ghost" onClick={onExit}>
          Vissza a kiválasztáshoz
        </Button>
      </div>

      <p className="summary__hint">
        Tipp: a gyenge tételeket nézd át a{" "}
        <Link to="/tanulas">Tanulás</Link> modulban is.
      </p>
    </Card>
  );
}
