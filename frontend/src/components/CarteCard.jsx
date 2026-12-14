
import { Link } from "react-router-dom";
import styles from "./CarteCard.module.css";

const ETICHETE_FORMAT = {
  fizica: "fizica",
  digital: "digital",
  audiobook: "audiobook",
};

export default function CarteCard({ carte, onToggle, onDelete }) {
  let clasaCard = styles.card;

  if (carte.read) {
    clasaCard = `${styles.card} ${styles.done}`;
  }

  let clasaBadge = "badge badge-" + carte.format;

  if (carte.format === "digital") {
    clasaBadge = "badge badge-digitala";
  }

  return (
    <li
      className={clasaCard}
      data-testid="item"
      data-id={carte.id}
    >
      <div className={styles.main}>
        <input
          type="checkbox"
          checked={carte.read}
          onChange={() => onToggle(carte.id)}
          aria-label={`Marcheaza ${carte.title}`}
          data-testid="item-toggle"
        />

        <div>
          <Link
            to={`/carti/${carte.id}`}
            className={styles.title}
            data-testid="item-link"
          >
            {carte.title}
          </Link>

          <span className={clasaBadge}>
            {ETICHETE_FORMAT[carte.format]}
          </span>

          {carte.categorie_nume && (
            <span className={styles.categorie}>{carte.categorie_nume}</span>
          )}
        </div>
      </div>

      <span className={styles.status}>
        {carte.read ? "Citita" : "Necitita"}
      </span>

      <button
        className="btn-danger"
        onClick={() => onDelete(carte.id)}
        aria-label={`Sterge ${carte.title}`}
        data-testid="item-delete"
      >
        Sterge
      </button>
    </li>
  );
}
