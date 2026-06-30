import { Link } from "react-router-dom";
import { Container, Card } from "../components/ui";
import { topics, readyTopics } from "../content/registry";
import "./home.css";

export function Home() {
  const total = topics.length;
  const ready = readyTopics().length;

  return (
    <Container>
      <section className="home-hero">
        <p className="eyebrow">Bevezetés a számításelméletbe II.</p>
        <h1 className="home-hero__title">
          Teljes szóbeli vizsgafelkészülés egy helyen
        </h1>
        <p className="prose home-hero__lead">
          A {total} vizsgatétel érthető kidolgozása LaTeX-képletekkel és
          interaktív gráf-vizualizációkkal, plusz egy gyakorló modul a
          szúrópróba-kérdésekre — hogy jegyzet nélkül, magabiztosan fel tudd
          mondani a tételeket.
        </p>
      </section>

      <div className="home-grid">
        <Link to="/tanulas" className="home-card-link">
          <Card className="home-card">
            <h2>Tanulás</h2>
            <p className="prose">
              Tételek definíciókkal, tételekkel, bizonyítás-vázakkal és
              vizuális gráf-példákkal. A megértésre hangolva.
            </p>
            <span className="home-card__meta">
              {ready} / {total} tétel kidolgozva
            </span>
          </Card>
        </Link>

        <Link to="/gyakorlas" className="home-card-link">
          <Card className="home-card">
            <h2>Gyakorlás</h2>
            <p className="prose">
              Szúrópróba-kérdések öntesztként: kérdés, válasz felfedése,
              önértékelés. A gyenge pontok célzott ismétlése.
            </p>
            <span className="home-card__meta">Önteszt minden kidolgozott tételből</span>
          </Card>
        </Link>
      </div>
    </Container>
  );
}
