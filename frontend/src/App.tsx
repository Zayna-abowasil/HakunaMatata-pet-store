
import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about";
import { translations } from "./translations";
import "./App.css";
import Footer from "./components/footer";
import Contact from "./pages/contact";
import Products from "./pages/products";
import AdminDashboard from "./admin/AdminDashboard";

function App() {
  const [language, setLanguage] = useState<"ar" | "he">("ar");
  const [menuOpen, setMenuOpen] = useState(false);

  const t = translations[language];

  function changeLanguage() {
    setLanguage(language === "ar" ? "he" : "ar");
  }

  return (
    <div dir="rtl">
      <header className="navbar">
        <Link to="/" className="navbar-logo">
          <img src="/images/logo.webp" alt="HakunaMatata Logo" />
          <span>HakunaMatata</span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            {t.home}
          </Link>

          <Link to="/products" onClick={() => setMenuOpen(false)}>
            {t.products}
          </Link>

          <Link to="/about" onClick={() => setMenuOpen(false)}>
            {t.aboutTitle}
          </Link>

          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            {t.contact}
          </Link>
        </nav>

       
<button className="language-btn" onClick={changeLanguage}>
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

  <span>{language === "ar" ? "עברית" : "العربية"}</span>
</button>


      </header>

      <Routes>
        <Route path="/" element={<Home language={language} />} />
        <Route path="/about" element={<About language={language} />} />
        <Route path="/contact" element={<Contact language={language} />} />
        <Route
          path="/products"
          element={<Products language={language} />}
            />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>

      <Footer language={language} />
    </div>
  );
}

export default App;
