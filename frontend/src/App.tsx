import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import SEO from "./components/SEO";

import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Products from "./pages/products";

import AdminGuard from "./admin/AdminGuard";

import { seoData } from "./seoData";

import "./App.css";

function App() {
  const [language, setLanguage] =
    useState<"ar" | "he">("ar");

  const location = useLocation();

  const isAdmin = location.pathname === "/admin";

  const currentSEO = (() => {
    switch (location.pathname) {
      case "/products":
        return seoData[language].products;

      case "/about":
        return seoData[language].about;

      case "/contact":
        return seoData[language].contact;

      case "/admin":
        return {
          title: "Admin Dashboard",
          description: "HakunaMatata administration.",
        };

      default:
        return seoData[language].home;
    }
  })();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = "rtl";
  }, [language]);

  function changeLanguage() {
    setLanguage((prev) =>
      prev === "ar" ? "he" : "ar"
    );
  }

  return (
    <div className="app" dir="rtl">
      <SEO
        title={currentSEO.title}
        description={currentSEO.description}
        noIndex={isAdmin}
      />

      <Navbar
        language={language}
        onLanguageChange={changeLanguage}
      />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<Home language={language} />}
          />

          <Route
            path="/about"
            element={<About language={language} />}
          />

          <Route
            path="/contact"
            element={<Contact language={language} />}
          />

          <Route
            path="/products"
            element={<Products language={language} />}
          />

          <Route
            path="/admin"
            element={<AdminGuard />}
          />
        </Routes>
      </main>

      <Footer language={language} />
    </div>
  );
}

export default App;