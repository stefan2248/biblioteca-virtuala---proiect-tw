
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchCarte } from "../api.js";
import styles from "./CarteDetaliuPage.module.css";

const ETICHETE_FORMAT = {
  fizica: "Fizica",
  digital: "Digital",
  audiobook: "Audiobook",
};

export default function CarteDetaliuPage() {
  const { id } = useParams();
  const [carte, setCarte] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    fetchCarte(id)
      .then((data) => {
        if (!ignore) {
          setCarte(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se incarca...
      </p>
    );
  }

  if (error || !carte) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Cartea nu a putut fi incarcata: {error}
        </p>
        <Link to="/">Inapoi la biblioteca</Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        Inapoi la biblioteca
      </Link>

      <h2 className={carte.read ? styles.done : undefined} data-testid="detail-title">
        {carte.title}
      </h2>

      <dl className={styles.fields}>
        <dt>Format</dt>
        <dd>
          <span className={`badge badge-${carte.format === "digital" ? "digitala" : carte.format}`}>
            {ETICHETE_FORMAT[carte.format]}
          </span>
        </dd>

        <dt>Status</dt>
        <dd>{carte.read ? "Citita" : "Necitita"}</dd>

        <dt>ID</dt>
        <dd>{carte.id}</dd>
      </dl>
    </section>
  );
}
