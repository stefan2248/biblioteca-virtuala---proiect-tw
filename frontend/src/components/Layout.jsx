
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./Layout.module.css";

function temaInitiala() {
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }

  return "light";
}

function navClass({ isActive }) {
  if (isActive) {
    return `${styles.link} ${styles.active}`;
  }

  return styles.link;
}

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tema, setTema] = useState(temaInitiala);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function handleTema() {
    const noua = tema === "dark" ? "light" : "dark";

    setTema(noua);
    document.documentElement.dataset.theme = noua;
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <h1>Biblioteca Virtuala</h1>
          <p>Gestioneaza colectia ta de carti.</p>

          <nav className={styles.nav} data-testid="nav">
            {user && (
              <NavLink to="/" end className={navClass}>
                Biblioteca
              </NavLink>
            )}

            <NavLink to="/despre" className={navClass}>
              Despre
            </NavLink>

            {user ? (
              <>
                <span className={styles.user}>{user.nume}</span>
                <button type="button" className={styles.logout} onClick={handleLogout} data-testid="logout">Iesire</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navClass}>Autentificare</NavLink>
                <NavLink to="/register" className={navClass}>Cont nou</NavLink>
              </>
            )}
          </nav>

          <button
            type="button"
            className={styles.themeButton}
            onClick={handleTema}
          >
            Schimba tema
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        Proiect Tehnologii Web
      </footer>
    </>
  );
}
