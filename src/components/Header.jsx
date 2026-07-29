import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/logo.jpg";
import { HashLink } from "react-router-hash-link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-top">
        <HashLink smooth to="/#top" className="logo" onClick={closeMenu}>
          <img src={logo} alt="Sunshine Construction" />

          <div className="logo-text">
            <h2>Sunshine Constructions</h2>
            <span>Building Your Dream</span>
          </div>
        </HashLink>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <div
        className={`mobile-nav-backdrop ${menuOpen ? "open" : ""}`}
        onClick={closeMenu}
      />

      <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>
        <HashLink smooth to="/#stats" onClick={closeMenu}>
          Statistics
        </HashLink>
        <HashLink smooth to="/#projects" onClick={closeMenu}>
          Projects
        </HashLink>
        <HashLink smooth to="/#services" onClick={closeMenu}>
          Services
        </HashLink>
        <HashLink smooth to="/#process" onClick={closeMenu}>
          Process
        </HashLink>
        <HashLink smooth to="/#mission" onClick={closeMenu}>
          Client Reviews
        </HashLink>
      </nav>

      <div className="header-right">
        <a
          href="https://wa.me/918903311111"
          className="quote-btn"
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          Contact Us
        </a>
      </div>
    </header>
  );
}