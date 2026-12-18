import { useEffect, useRef, useState } from "react";
import CarteList from "../components/CarteList.jsx";
import CarteForm from "../components/CarteForm.jsx";
import BookScene from "../components/BookScene.jsx";
import Icon from "../components/Icon.jsx";
import { fetchCarti, fetchCategorii, createCarte, updateCarte, deleteCarte } from "../api.js";
import styles from "./CartiPage.module.css";

export default function CartiPage() {
  const [carti, setCarti] = useState([]);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cautare, setCautare] = useState("");
  const [filtru, setFiltru] = useState("toate");
  const formular = useRef(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const [data, dateCategorii] = await Promise.all([fetchCarti(), fetchCategorii()]);
        if (!ignore) { setCarti(data); setCategorii(dateCategorii); }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  async function handleAdd(carte) {
    const creata = await createCarte(carte);
    setCarti((prev) => [creata, ...prev]);
    setCautare("");
    setFiltru("toate");
    formular.current.close();
  }

  async function handleToggleCitita(id) {
    const carte = carti.find((c) => c.id === id);
    if (!carte) return;
    try {
      const actualizata = await updateCarte(id, { read: !carte.read });
      setCarti((prev) => prev.map((c) => c.id === id ? actualizata : c));
      setError(null);
    } catch (err) { setError(err.message); }
  }

  async function handleDelete(id) {
    try {
      await deleteCarte(id);
      setCarti((prev) => prev.filter((c) => c.id !== id));
      setError(null);
    } catch (err) { setError(err.message); }
  }

  function deschideFormular() {
    formular.current.showModal();
    formular.current.querySelector("input").focus();
  }

  const citite = carti.filter((c) => c.read).length;
  const procent = carti.length ? Math.round(citite / carti.length * 100) : 0;
  const cartiVizibile = carti.filter((c) => {
    const corespundeStatus = filtru === "toate" || (filtru === "citite" ? c.read : !c.read);
    return corespundeStatus && c.title.toLocaleLowerCase("ro").includes(cautare.trim().toLocaleLowerCase("ro"));
  });
  const filtre = [
    { value: "toate", label: "Toate", count: carti.length },
    { value: "necitite", label: "De citit", count: carti.length - citite },
    { value: "citite", label: "Citite", count: citite },
  ];

  return (
    <div>
      <section className={styles.hero} aria-labelledby="biblioteca-titlu">
        <div className={styles.heroText}>
          <span className={styles.eyebrow}><span /> SPATIUL TAU DE LECTURA</span>
          <h2 id="biblioteca-titlu">Mai putin zgomot.<br />Mai multe <em>povesti.</em></h2>
          <p>Un loc pentru cartile pe care le iubesti.<br />Si pentru cele pe care inca nu le-ai descoperit.</p>
          <button type="button" className={styles.addButton} onClick={deschideFormular} aria-haspopup="dialog"><Icon name="plus" size={17} /> Adauga o carte <Icon name="arrow" size={16} /></button>
        </div>
        <BookScene />
      </section>

      <section className={styles.stats} aria-label="Statistici biblioteca">
        <div className={styles.stat}><span className={styles.statIcon}><Icon name="book" /></span><div><strong>{loading ? "--" : String(carti.length).padStart(2, "0")}</strong><span>carti in colectie</span></div></div>
        <div className={styles.stat}><span className={styles.statIcon}><Icon name="check" /></span><div><strong>{loading ? "--" : String(citite).padStart(2, "0")}</strong><span>povesti incheiate</span></div></div>
        <div className={styles.progressStat}><div><span>Din biblioteca ta</span><strong>{loading ? "--" : `${procent}%`} <small>citit</small></strong></div><progress value={procent} max="100" aria-label="Procent carti citite" /></div>
      </section>

      <div className={styles.workspace}>
        <section className={styles.collection} aria-labelledby="colectie-titlu">
          <div className={styles.sectionHeading}><div><span className={styles.kicker}>RAFTUL PERSONAL</span><h2 id="colectie-titlu">Cartile mele<span>.</span></h2></div><span className={styles.collectionCount}>{carti.length} carti in colectie</span></div>
          <div className={styles.toolbar}>
            <div className={styles.filters} role="group" aria-label="Filtreaza cartile">
              {filtre.map((f) => <button key={f.value} type="button" aria-pressed={filtru === f.value} className={filtru === f.value ? styles.selected : undefined} onClick={() => setFiltru(f.value)}>{f.label}<span>{f.count}</span></button>)}
            </div>
            <label className={styles.search}><Icon name="search" size={16} /><input type="search" value={cautare} onChange={(e) => setCautare(e.target.value)} placeholder="Cauta un titlu..." aria-label="Cauta in biblioteca" /></label>
          </div>
          {loading && <p className="info" data-testid="loading">Se incarca biblioteca...</p>}
          {error && <p className="error" role="alert" data-testid="error">{error}</p>}
          {!loading && <>
            <p className="sr-only" role="status">{cartiVizibile.length} carti afisate</p>
            <CarteList carti={cartiVizibile} onToggle={handleToggleCitita} onDelete={handleDelete} mesajGol={carti.length ? "Nicio carte nu corespunde cautarii. Incearca alt titlu sau filtru." : "Raftul tau asteapta prima poveste. Adauga o carte ca sa incepi."} />
          </>}
        </section>

        <dialog className={styles.addPanel} ref={formular} aria-labelledby="adauga-titlu">
          <button type="button" className={styles.closeButton} onClick={() => formular.current.close()} aria-label="Inchide formularul">
            <Icon name="plus" size={21} />
          </button>
          <span className={styles.addIcon}><Icon name="plus" size={23} /></span>
          <span className={styles.kicker}>URMATORUL CAPITOL</span>
          <h2 id="adauga-titlu">O carte noua <br />pe raft.</h2>
          <p className={styles.addDescription}>Ai gasit ceva de citit? <br />Pastreaza-i un loc aici.</p>
          <CarteForm categorii={categorii} onSubmit={handleAdd} />
          <div className={styles.panelNote}><Icon name="book" size={15} /><span>O biblioteca construita carte cu carte.</span></div>
        </dialog>
      </div>
    </div>
  );
}
