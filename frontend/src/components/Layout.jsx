import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import Icon from "./Icon.jsx";
import styles from "./Layout.module.css";

function temaInitiala() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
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
          <NavLink to="/" className={styles.brand} aria-label="Biblioteca Virtuala - acasa">
            <span className={styles.logo}><Icon name="book" size={23} /></span>
            <h1>Biblioteca<span>Virtuala</span></h1>
          </NavLink>
          <nav className={styles.nav} data-testid="nav">
            {user && <NavLink to="/" end className={navClass}>Biblioteca</NavLink>}
            <NavLink to="/despre" className={navClass}>Despre</NavLink>
            {!user && <>
              <NavLink to="/login" className={navClass}>Autentificare</NavLink>
              <NavLink to="/register" className={navClass}>Cont nou</NavLink>
            </>}
          </nav>
          <div className={styles.tools}>
            <button type="button" className={styles.themeButton} onClick={handleTema} aria-label="Schimba tema" title="Schimba tema">
              <Icon name={tema === "dark" ? "sun" : "moon"} size={19} />
            </button>
            {user && <>
              <span className={styles.user}><span className={styles.avatar} aria-hidden="true">{user.nume.slice(0, 1).toUpperCase()}</span><span>{user.nume}</span></span>
              <button type="button" className={styles.logout} onClick={handleLogout} data-testid="logout">Iesire</button>
            </>}
          </div>
        </div>
      </header>
      <main className={styles.main}><Outlet /></main>
      <footer className={styles.footer}><span>Biblioteca Virtuala</span><span>Proiect Tehnologii Web</span></footer>
    </>
  );
}
