import { Link } from "react-router-dom";
import { Container, Card, Badge } from "../../components/ui";
import { topics } from "../../content/registry";
import { useProgress, progressRatio } from "../../lib/useProgress";
import { stripMarkup } from "../../lib/stripMarkup";
import "./learn.css";

/** Egy tétel követhető egységeinek száma (definíció + tétel + buktató). */
function trackableCount(t: (typeof topics)[number]): number {
  return (
    (t.definitions?.length ?? 0) +
    (t.theorems?.length ?? 0) +
    (t.pitfalls?.length ?? 0)
  );
}

function ProgressRing({ ratio }: { ratio: number }) {
  const pct = Math.round(ratio * 100);
  const deg = Math.round(ratio * 360);
  return (
    <span
      className={`progress-ring ${pct >= 100 ? "is-complete" : ""}`}
      style={{ ["--deg" as string]: `${deg}deg` }}
      aria-label={`Haladás: ${pct}%`}
      title={`Haladás: ${pct}%`}
    >
      <span className="progress-ring__label">{pct}%</span>
    </span>
  );
}

export function LearnList() {
  const { topicSummary } = useProgress("");
  return (
    <Container>
      <header className="learn-head">
        <p className="eyebrow">Tanulás</p>
        <h1>Vizsgatételek</h1>
        <p className="prose learn-head__lead">
          A tételsor mind a {topics.length} tétele. Válassz egyet a részletes
          kidolgozáshoz — definíciók, tételek, bizonyítás-vázak és interaktív
          gráf-példák.
        </p>
      </header>

      <ol className="topic-list">
        {topics.map((t) => {
          const ready = t.status === "ready";
          const total = trackableCount(t);
          const ratio =
            ready && total > 0
              ? progressRatio(topicSummary(t.id, total))
              : 0;
          const inner = (
            <Card className={`topic-row ${ready ? "" : "topic-row--planned"}`}>
              <span className="topic-row__num">{t.number}</span>
              <span className="topic-row__title">{stripMarkup(t.title)}</span>
              {ready ? (
                total > 0 && <ProgressRing ratio={ratio} />
              ) : (
                <Badge tone="planned">Kidolgozás alatt</Badge>
              )}
            </Card>
          );
          return (
            <li key={t.id}>
              {ready ? (
                <Link to={`/tanulas/${t.id}`} className="topic-row__link">
                  {inner}
                </Link>
              ) : (
                <div aria-disabled="true" className="topic-row__link is-disabled">
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </Container>
  );
}
