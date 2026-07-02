import { Link } from "react-router-dom";
import { Container, Card } from "../components/ui";
import { topics } from "../content/registry";
import "./home.css";

export function Home() {
  const total = topics.length;

  return (
    <Container>
      <section className="home-hero">
        <p className="eyebrow">Bevezetés a számításelméletbe II.</p>
        <h1 className="home-hero__title">
          Teljes szóbeli vizsgafelkészülés egy helyen
        </h1>
        <p className="prose home-hero__lead">
          Mind a {total} tétel egy helyen, érthetően elmagyarázva — a gráfok
          működését lépésről lépésre végignézheted, majd kérdésekkel le is
          tesztelheted magad. Hogy a szóbelin jegyzet nélkül, magabiztosan
          mondd fel a tételeket.
        </p>
      </section>

      <div className="home-grid">
        <Link to="/tanulas" className="home-card-link">
          <Card className="home-card">
            <h2>Tanulás</h2>
            <p className="prose">
              Vedd át a tételeket lépésről lépésre: mit mondj a szóbelin, miért
              igaz, és hogyan néz ki mindez a gráfokon.
            </p>
          </Card>
        </Link>

        <Link to="/gyakorlas" className="home-card-link">
          <Card className="home-card">
            <h2>Gyakorlás</h2>
            <p className="prose">
              Tedd próbára magad: megkapod a kérdést, válaszolsz fejből, majd
              felfeded a megoldást. Így kiderül, mit tudsz már biztosan, és mit
              érdemes még átnézned.
            </p>
          </Card>
        </Link>

        <Link to="/vizsgalap" className="home-card-link">
          <Card className="home-card">
            <h2>Vizsgalap</h2>
            <p className="prose">
              A vizsgán kiosztott tételsor pontos mása. Húzd rá az egeret a
              fontos részekre — megmutatja, mit kérdezhetnek ott, hogy papíron
              is bevillanjanak a lényeges dolgok.
            </p>
          </Card>
        </Link>
      </div>
    </Container>
  );
}
