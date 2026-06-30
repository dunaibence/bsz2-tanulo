import { Link } from "react-router-dom";
import { Container, Card, Badge } from "../../components/ui";
import { topics } from "../../content/registry";
import "./learn.css";

export function LearnList() {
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
          const inner = (
            <Card className={`topic-row ${ready ? "" : "topic-row--planned"}`}>
              <span className="topic-row__num">{t.number}</span>
              <span className="topic-row__title">{t.title}</span>
              {ready ? (
                <Badge tone="ready" dot>
                  Kész
                </Badge>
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
