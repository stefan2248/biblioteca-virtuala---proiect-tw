import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import styles from "./CarteCard.module.css";

const FORMATE = {
  fizica: { label: "Fizica", icon: "book", color: "sage" },
  digital: { label: "Digital", icon: "tablet", color: "lavender" },
  audiobook: { label: "Audiobook", icon: "headphones", color: "peach" },
};

export default function CarteCard({ carte, onToggle, onDelete }) {
  const format = FORMATE[carte.format] || FORMATE.fizica;
  return (
    <li className={`${styles.card} ${styles[format.color]}`} data-testid="item" data-id={carte.id}>
      <Link to={`/carti/${carte.id}`} className={styles.cover} data-testid="item-link">
        <span className={styles.coverTop}><span>BIBLIOTECA PERSONALA</span><Icon name={format.icon} size={16} /></span>
        <span className={styles.coverTitle}>{carte.title}</span>
        <span className={styles.coverArt} aria-hidden="true"><i /><i /><i /></span>
        <span className={styles.coverBottom}><span>{carte.categorie_nume || "Colectia mea"}</span><Icon name="arrow" size={16} /></span>
      </Link>
      <div className={styles.metadata}><span><Icon name={format.icon} size={12} />{format.label}</span><span className={styles.catalog}>NR. {String(carte.id).padStart(3, "0")}</span></div>
      <div className={styles.actions}>
        <label className={`${styles.readControl} ${carte.read ? styles.done : ""}`}>
          <input type="checkbox" checked={carte.read} onChange={() => onToggle(carte.id)} aria-label={`Marcheaza ${carte.title}`} data-testid="item-toggle" />
          <span className={styles.checkmark}><Icon name={carte.read ? "check" : "plus"} size={12} /></span>
          <span>{carte.read ? "Citita" : "De citit"}</span>
        </label>
        <button type="button" className={styles.delete} onClick={() => onDelete(carte.id)} aria-label={`Sterge ${carte.title}`} title="Sterge cartea" data-testid="item-delete"><Icon name="trash" size={15} /></button>
      </div>
    </li>
  );
}
