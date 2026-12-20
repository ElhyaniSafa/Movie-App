import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cls = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <header className={scrolled ? "navbar solid" : "navbar"}>
      <Link to="/" className="brand">CINÉSEARCH</Link>
      <nav>
        <NavLink to="/" end className={cls}>Accueil</NavLink>
        <NavLink to="/movies" className={cls}>Films</NavLink>
        <NavLink to="/about" className={cls}>À propos</NavLink>
      </nav>
      <Link to="/movies" className="nav-search" aria-label="Rechercher un film">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" />
        </svg>
      </Link>
    </header>
  );
}
