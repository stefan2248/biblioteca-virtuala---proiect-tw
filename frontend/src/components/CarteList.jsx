import CarteCard from "./CarteCard.jsx";
import Icon from "./Icon.jsx";
import styles from "./CarteList.module.css";

export default function CarteList({ carti, onToggle, onDelete, mesajGol = "Nu exista nicio carte." }) {
  if (carti.length === 0) {
    return <div className={styles.empty} data-testid="empty"><Icon name="book" size={29} /><p>{mesajGol}</p></div>;
  }
  return (
    <ul className={styles.list}>
      {carti.map((carte) => <CarteCard key={carte.id} carte={carte} onToggle={onToggle} onDelete={onDelete} />)}
    </ul>
  );
}
