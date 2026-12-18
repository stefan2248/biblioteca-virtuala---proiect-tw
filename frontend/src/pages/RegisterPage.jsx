import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import AuthIntro from "../components/AuthIntro.jsx";
import styles from "./AuthForm.module.css";

const PAROLA_MIN = 8;

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [nume, setNume] = useState("");
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [confirmare, setConfirmare] = useState("");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  if (user) return <Navigate to="/" replace />;

  function valideaza() {
    if (!nume.trim()) return "Numele este obligatoriu.";
    if (!email.includes("@")) return "Email invalid.";
    if (parola.length < PAROLA_MIN) return `Parola trebuie sa aiba minimum ${PAROLA_MIN} caractere.`;
    if (parola !== confirmare) return "Parolele nu coincid.";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setTrimite(true);
    try {
      await register(nume.trim(), email, parola);
      navigate("/", { replace: true });
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <div className={styles.layout}>
      <AuthIntro />
    <section className={styles.wrap}>
      <span className={styles.kicker}>PRIMUL CAPITOL</span>
      <h2>Fa-ti loc pe raft.</h2>
      <p className={styles.description}>Creeaza un cont pentru biblioteca ta.</p>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label>Nume<input type="text" value={nume} onChange={(e) => setNume(e.target.value)} autoComplete="name" /></label>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
        <label>Parola<input type="password" value={parola} onChange={(e) => setParola(e.target.value)} autoComplete="new-password" /></label>
        <label>Confirma parola<input type="password" value={confirmare} onChange={(e) => setConfirmare(e.target.value)} autoComplete="new-password" /></label>
        {eroare && <p className="error">{eroare}</p>}
        <button type="submit" className={styles.submit} disabled={trimite}>{trimite ? "Se creeaza..." : "Creeaza cont"}</button>
      </form>
      <p className={styles.alt}>Ai deja cont? <Link to="/login">Autentifica-te</Link></p>
    </section>
    </div>
  );
}
