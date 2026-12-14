
import { useEffect, useState } from "react";
import CarteList from "../components/CarteList.jsx";
import CarteForm from "../components/CarteForm.jsx";
import {
  fetchCarti,
  fetchCategorii,
  createCarte,
  updateCarte,
  deleteCarte,
} from "../api.js";
import styles from "./CartiPage.module.css";

export default function CartiPage() {
  const [carti, setCarti] = useState([]);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const [data, dateCategorii] = await Promise.all([
          fetchCarti(),
          fetchCategorii(),
        ]);

        if (!ignore) {
          setCarti(data);
          setCategorii(dateCategorii);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, []);

  async function handleAdd(carte) {
    const creata = await createCarte(carte);
    setCarti((prev) => [creata, ...prev]);
  }

  async function handleToggleCitita(id) {
    const carte = carti.find((c) => c.id === id);

    if (!carte) {
      return;
    }

    try {
      const actualizata = await updateCarte(id, {
        read: !carte.read,
      });

      setCarti((prev) =>
        prev.map((c) => {
          if (c.id === id) {
            return actualizata;
          }
          return c;
        })
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteCarte(id);
      setCarti((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const necitite = carti.filter((c) => !c.read).length;

  return (
    <div className={styles.grid}>
      <section className="panel">
        <h2>Adauga carte</h2>
        <CarteForm categorii={categorii} onSubmit={handleAdd} />
      </section>

      <section className="panel">
        <h2>Cartile mele</h2>

        <p className={styles.summary}>
          {carti.length} carti, dintre care {necitite} necitite
        </p>

        {loading && (
          <p className="info" data-testid="loading">
            Se incarca biblioteca...
          </p>
        )}

        {error && (
          <p className="error" data-testid="error">
            {error}
          </p>
        )}

        {!loading && (
          <CarteList
            carti={carti}
            onToggle={handleToggleCitita}
            onDelete={handleDelete}
          />
        )}
      </section>
    </div>
  );
}
