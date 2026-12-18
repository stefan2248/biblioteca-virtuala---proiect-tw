import styles from "./BookScene.module.css";

export default function BookScene() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.orbit} />
      <div className={styles.orbitSmall} />
      <span className={styles.star}>+</span>
      <div className={`${styles.book} ${styles.back}`}><span>O LUME<br />DE IDEI.</span><small>VOLUMUL 02</small></div>
      <div className={`${styles.book} ${styles.front}`}><small>BIBLIOTECA VIRTUALA</small><span>Un nou<br />capitol<span className={styles.dot}>.</span></span><i /><small>DESCHIDE O POVESTE</small></div>
      <span className={styles.caption}>Mai aproape de urmatoarea poveste.</span>
    </div>
  );
}
