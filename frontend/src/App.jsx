
import { useEffect, useState } from "react";
import CarteList from "./components/CarteList.jsx";
import CarteForm from "./components/CarteForm.jsx";
import {
  fetchCarti,
  createCarte,
  updateCarte,
  deleteCarte,
} from "./api.js";

function temaInitiala() {
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }

  return "light";
}

export default function App() {
  const [carti, setCarti] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tema, setTema] = useState(temaInitiala);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const data = await fetchCarti();

        console.log("Carti primite de la API:", data);

        if (!ignore) {
          setCarti(data);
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
    setCarti((prev) => [...prev, creata]);
  }

  function handleTema() {
    let noua;

    if (tema === "dark") {
      noua = "light";
    } else {
      noua = "dark";
    }

    setTema(noua);
    document.documentElement.dataset.theme = noua;
  }

  async function handleToggleCitita(id) {
    const carte = carti.find((c) => c.id === id);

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
    <>
      <header className="app-header">
        <h1>Biblioteca Virtuala</h1>
        <p>Gestioneaza colectia ta de carti.</p>

        <p className="app-count">
          {carti.length} carti, dintre care {necitite} necitite
        </p>

        <button type="button" onClick={handleTema}>
          Schimba tema
        </button>
      </header>

      <main className="container">
        <section className="panel">
          <h2>Adauga carte</h2>
          <CarteForm onAdd={handleAdd} />
        </section>

        <section className="panel">
          <h2>Cartile mele</h2>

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
      </main>
    </>
  );
}
