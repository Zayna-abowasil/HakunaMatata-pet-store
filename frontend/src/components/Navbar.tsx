import { useState } from "react";
import { Link } from "react-router-dom";
import { translations } from "../translations";
import "../styles/Navbar.css";

interface NavbarProps {
  language: "ar" | "he";
  onLanguageChange: () => void;
}

function Navbar({
  language,
  onLanguageChange
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const t = translations[language];

  const navItems = [
    { path: "/", label: t.home },
    { path: "/products", label: t.products },
    { path: "/about", label: t.aboutTitle },
    { path: "/contact", label: t.contact }
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <Link
        to="/"
        className="navbar-logo"
        onClick={closeMenu}
      >
        <img
          src="/images/logo.webp"
          alt="HakunaMatata Logo"
        />
        <span>HakunaMatata</span>
      </Link>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen(prev => !prev)}
        aria-label={
          language === "ar" ? "القائمة" : "תפריט"
        }
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav
        id="main-navigation"
        className={menuOpen ? "nav-links open" : "nav-links"}
      >
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        className="language-btn"
        onClick={onLanguageChange}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>

        <span lang={language === "ar" ? "he" : "ar"}>
          {language === "ar" ? "עברית" : "العربية"}
        </span>
      </button>
    </header>
  );
}

export default Navbar;