import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import AuthIntro from "../components/AuthIntro.jsx";
import styles from "./AuthForm.module.css";

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);
  const destinatie = location.state?.from?.pathname || "/";

  if (user) return <Navigate to={destinatie} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !parola) {
      setEroare("Completeaza email-ul si parola.");
      return;
    }

    setTrimite(true);
    try {
      await login(email, parola);
      navigate(destinatie, { replace: true });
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
      <span className={styles.kicker}>BIBLIOTECA PERSONALA</span>
      <h2>Inapoi printre carti.</h2>
      <p className={styles.description}>Intra in cont si continua de unde ai ramas.</p>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" data-testid="login-email" />
        </label>
        <label>
          Parola
          <input type="password" value={parola} onChange={(e) => setParola(e.target.value)} autoComplete="current-password" data-testid="login-password" />
        </label>
        {eroare && <p className="error" data-testid="login-error">{eroare}</p>}
        <button type="submit" className={styles.submit} disabled={trimite} data-testid="login-submit">
          {trimite ? "Se verifica..." : "Intra in cont"}
        </button>
      </form>
      <p className={styles.alt}>Nu ai cont? <Link to="/register">Creeaza unul</Link></p>
      <p className={styles.demo}>Cont demo: stefan@biblioteca.local / parola123</p>
    </section>
    </div>
  );
}
