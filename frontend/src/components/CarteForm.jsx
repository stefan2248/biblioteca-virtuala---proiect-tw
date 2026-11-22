
import { useState } from "react";
import styles from "./CarteForm.module.css";

const FORMATE = [
  { value: "fizica", label: "Fizica" },
  { value: "digital", label: "Digital" },
  { value: "audiobook", label: "Audiobook" },
];

export default function CarteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [format, setFormat] = useState("fizica");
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
      await onAdd({
        title: title.trim(),
        format,
        read: false,
      });

      setTitle("");
      setFormat("fizica");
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
        {trimite ? "Se salveaza..." : "Adauga cartea"}
      </button>
    </form>
  );
}
