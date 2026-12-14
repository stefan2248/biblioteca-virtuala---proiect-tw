import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import CarteForm from "../components/CarteForm.jsx";
import { deleteCarte, fetchCarte, fetchCategorii, updateCarte } from "../api.js";
import styles from "./CarteDetaliuPage.module.css";

const ETICHETE_FORMAT = {
  fizica: "Fizica",
  digital: "Digital",
  audiobook: "Audiobook",
};

export default function CarteDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [carte, setCarte] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;

    Promise.all([fetchCarte(id), fetchCategorii()])
      .then(([dateCarte, dateCategorii]) => {
        if (!ignore) {
          setCarte(dateCarte);
          setCategorii(dateCategorii);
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

  async function handleSave(modificari) {
    const actualizata = await updateCarte(carte.id, modificari);
    setCarte(actualizata);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Stergi "${carte.title}"?`)) return;

    try {
      await deleteCarte(carte.id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se incarca...
      </p>
    );
  }

  if (!carte) {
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

      {editare ? (
        <>
          <h2>Editeaza cartea</h2>
          <CarteForm
            categorii={categorii}
            initial={carte}
            onSubmit={handleSave}
            submitLabel="Salveaza"
            resetDupaSalvare={false}
            arataStatus
          />
          <button type="button" className={styles.cancel} onClick={() => setEditare(false)}>
            Renunta
          </button>
        </>
      ) : (
        <>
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

            <dt>Categorie</dt>
            <dd>{carte.categorie_nume ?? "Fara categorie"}</dd>

            <dt>Status</dt>
            <dd>{carte.read ? "Citita" : "Necitita"}</dd>

            <dt>Creat la</dt>
            <dd>{new Date(carte.created_at).toLocaleString("ro-RO")}</dd>

            <dt>ID</dt>
            <dd>{carte.id}</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button type="button" className={styles.edit} onClick={() => setEditare(true)} data-testid="detail-edit">
              Editeaza
            </button>
            <button type="button" className="btn-danger" onClick={handleDelete} data-testid="detail-delete">
              Sterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}
