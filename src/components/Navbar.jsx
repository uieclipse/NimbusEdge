// src/components/Navbar.jsx
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { SECTIONS } from "../data/profile";
import { scrollToSection, useScrollProgress, useScrollSpy } from "../lib/interactive";
import ResumeLink from "./ResumeLink";
import "./Navbar.css";

const SECTION_IDS = SECTIONS.map((s) => s.id);
const LEFT = SECTIONS.slice(0, 3);
const RIGHT = SECTIONS.slice(3);

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const progress = useScrollProgress();
  const active = useScrollSpy(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const onHome = location.pathname === "/";

  function goTo(id) {
    setMenuOpen(false);
    // Contact lives in the footer, which is on every page.
    if (onHome || id === "contact") scrollToSection(id);
    else navigate("/", { state: { scrollTo: id } });
  }

  function handleLogout() {
    setMenuOpen(false);
    logout();
    navigate("/");
  }

  const link = (s) => (
    <button
      key={s.id}
      type="button"
      className={`nav-pill ${onHome && active === s.id ? "nav-pill--active" : ""}`}
      aria-current={onHome && active === s.id ? "true" : undefined}
      onClick={() => goTo(s.id)}
    >
      {s.label}
    </button>
  );

  const account = user ? (
    <>
      {user.role === "admin" && (
        <Link to="/admin" className="nav-account" onClick={() => setMenuOpen(false)}>Admin</Link>
      )}
      <Link to="/profile" className="nav-account nav-account--user" onClick={() => setMenuOpen(false)}>
        <span className="nav-avatar">{user.name.charAt(0).toUpperCase()}</span>
        {user.name.split(" ")[0]}
      </Link>
      <button type="button" className="nav-account" onClick={handleLogout}>Log out</button>
    </>
  ) : (
    <Link to="/login" className="nav-account" onClick={() => setMenuOpen(false)}>Log in</Link>
  );

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <header className="navbar">
        <div className="navbar__pill">
          <nav className="navbar__side navbar__side--left" aria-label="Sections">
            {LEFT.map(link)}
          </nav>

          <button type="button" className="navbar__brand" onClick={() => goTo("home")} aria-label="Sanjay Nandi — home">
            <span className="navbar__brand-mark">SN</span>
            <span className="navbar__brand-word">SANJAY</span>
          </button>

          <nav className="navbar__side navbar__side--right" aria-label="More sections">
            {RIGHT.map(link)}
          </nav>

          <ResumeLink className="nav-resume" label="Resume" />
          <div className="navbar__account">{account}</div>

          <button
            type="button"
            className={`navbar__burger ${menuOpen ? "navbar__burger--open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>

        <div className={`navbar__drawer ${menuOpen ? "navbar__drawer--open" : ""}`}>
          {SECTIONS.map(link)}
          <ResumeLink className="nav-resume nav-resume--drawer" label="Download resume" onClick={() => setMenuOpen(false)} />
          <div className="navbar__drawer-account">{account}</div>
        </div>
      </header>
    </>
  );
}
