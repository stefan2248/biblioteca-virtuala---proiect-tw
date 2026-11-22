
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="panel" data-testid="not-found">
      <h2>Pagina nu exista</h2>

      <p className="info">
        Adresa introdusa nu duce la nicio pagina.
      </p>

      <Link to="/">
        Inapoi la biblioteca
      </Link>
    </section>
  );
}
