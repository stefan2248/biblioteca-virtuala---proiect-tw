import BookScene from "./BookScene.jsx";
import styles from "../pages/AuthForm.module.css";

export default function AuthIntro() {
  return (
    <aside className={styles.intro}>
      <span className={styles.eyebrow}>BINE AI VENIT IN BIBLIOTECA TA</span>
      <h2>Toate povestile.<br /><em>Un singur loc.</em></h2>
      <p>Cartile preferate, lecturile de maine si<br />bucuria de a le pastra impreuna.</p>
      <BookScene />
      <span className={styles.introNote}>Fa loc urmatoarei povesti.</span>
    </aside>
  );
}
