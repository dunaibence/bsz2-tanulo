import { Link } from "react-router-dom";
import { Container, Button } from "../components/ui";

export function NotFound() {
  return (
    <Container>
      <p className="eyebrow">404</p>
      <h1>Nincs ilyen oldal</h1>
      <p className="prose" style={{ marginBlock: "var(--sp-md) var(--sp-lg)" }}>
        A keresett oldal nem található. Térj vissza a kezdőlapra, és válaszd a
        Tanulás vagy a Gyakorlás modult.
      </p>
      <Link to="/">
        <Button variant="primary">Vissza a kezdőlapra</Button>
      </Link>
    </Container>
  );
}
