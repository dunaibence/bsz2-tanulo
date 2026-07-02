import { NavLink, Outlet } from "react-router-dom";
import { Container } from "../components/ui";
import "./layout.css";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "nav__link is-active" : "nav__link";

export function AppLayout() {
  return (
    <div className="app-shell">
      <header className="nav">
        <Container className="nav__inner">
          <NavLink to="/" className="nav__brand" aria-label="BSZ2 Vizsgafelkészítő — kezdőlap">
            <span className="nav__brand-mark" aria-hidden="true">BSZ2</span>
            <span className="nav__brand-text">
              <span className="nav__brand-name">Vizsgafelkészítő</span>
              <span className="nav__brand-sub">Bevezetés a Számításelméletbe II.</span>
            </span>
          </NavLink>
          <nav className="nav__links" aria-label="Fő navigáció">
            <NavLink to="/tanulas" className={linkClass}>
              Tanulás
            </NavLink>
            <NavLink to="/gyakorlas" className={linkClass}>
              Gyakorlás
            </NavLink>
            <NavLink to="/vizsgalap" className={linkClass}>
              Vizsgalap
            </NavLink>
          </nav>
        </Container>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <Container>
          Bevezetés a számításelméletbe II. — szóbeli vizsgafelkészülés.
        </Container>
      </footer>
    </div>
  );
}
