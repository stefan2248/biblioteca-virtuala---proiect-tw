
import { useState } from "react";
import styles from "./CarteForm.module.css";

const FORMATE = [
  { value: "fizica", label: "Fizica" },
  { value: "digital", label: "Digital" },
  { value: "audiobook", label: "Audiobook" },
];

const GOL = { title: "", format: "fizica", categorie_id: null, read: false };

export default function CarteForm({
  categorii = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adauga cartea",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [title, setTitle] = useState(initial.title);
  const [format, setFormat] = useState(initial.format);
  const [categorieId, setCategorieId] = useState(initial.categorie_id);
  const [read, setRead] = useState(initial.read);
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = title.trim();

    if (t === "") return "Titlul este obligatoriu.";
    if (t.length > 100) return "Titlul are maximum 100 de caractere.";

    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const mesaj = valideaza();

    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);

    try {
      await onSubmit({
        title: title.trim(),
        format,
        categorie_id: categorieId,
        read,
      });

      if (resetDupaSalvare) {
        setTitle(GOL.title);
        setFormat(GOL.format);
        setCategorieId(GOL.categorie_id);
        setRead(GOL.read);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      data-testid="form"
    >
      <label className={styles.field}>
        Titlu
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (eroare) setEroare("");
          }}
          placeholder="Ex: Ion"
          maxLength={100}
          aria-invalid={Boolean(eroare)}
          className={eroare ? styles.invalid : ""}
          data-testid="form-title"
        />
      </label>

      <label className={styles.field}>
        Format
        <select
          value={format}
          onChange={(e) => setFormat(e.target.value)}
          data-testid="form-format"
        >
          {FORMATE.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        Categorie
        <select
          value={categorieId ?? ""}
          onChange={(e) =>
            setCategorieId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-categorie_id"
        >
          <option value="">Fara categorie</option>
          {categorii.map((categorie) => (
            <option key={categorie.id} value={categorie.id}>
              {categorie.nume}
            </option>
          ))}
        </select>
      </label>

      {arataStatus && (
        <label className={`${styles.field} ${styles.checkbox}`}>
          <input
            type="checkbox"
            checked={read}
            onChange={(e) => setRead(e.target.checked)}
            data-testid="form-read"
          />
          Citita
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button
        type="submit"
        className={styles.submit}
        disabled={trimite}
        data-testid="form-submit"
      >
        {trimite ? "Se salveaza..." : submitLabel}
      </button>
    </form>
  );
}
