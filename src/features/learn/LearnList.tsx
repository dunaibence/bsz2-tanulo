import { Link } from "react-router-dom";
import { Container, Card, Badge } from "../../components/ui";
import { topics } from "../../content/registry";
import { useProgress, progressRatio, type ProgressSummary } from "../../lib/useProgress";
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

function ProgressRing({ summary }: { summary: ProgressSummary }) {
  const pct = Math.round(progressRatio(summary) * 100);
  const { knownCount, unsureCount, total } = summary;
  // Szegmens-határok fokban: kék (értem) → borosztyán (bizonytalan) → szürke.
  const knownDeg = total > 0 ? (knownCount / total) * 360 : 0;
  const unsureDeg = total > 0 ? (unsureCount / total) * 360 : 0;
  const knownEnd = knownDeg;
  const unsureEnd = knownDeg + unsureDeg;
  const gradient = `conic-gradient(var(--c-accent) 0deg ${knownEnd}deg, var(--c-warning) ${knownEnd}deg ${unsureEnd}deg, var(--c-border) ${unsureEnd}deg 360deg)`;
  const label =
    unsureCount > 0
      ? `Haladás: ${pct}% — ${knownCount} értem, ${unsureCount} bizonytalan`
      : `Haladás: ${pct}%`;
  return (
    <span
      className={`progress-ring ${pct >= 100 ? "is-complete" : ""}`}
      style={{ ["--ring-bg" as string]: gradient }}
      aria-label={label}
      title={label}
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
          const summary = ready && total > 0 ? topicSummary(t.id, total) : null;
          const inner = (
            <Card className={`topic-row ${ready ? "" : "topic-row--planned"}`}>
              <span className="topic-row__num">{t.number}</span>
              <span className="topic-row__title">{stripMarkup(t.title)}</span>
              {ready ? (
                summary && <ProgressRing summary={summary} />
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
