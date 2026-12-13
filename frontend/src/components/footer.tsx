


import { Link } from "react-router-dom";
import "../styles/Footer.css";

type FooterProps = {
  language: "ar" | "he";
};
const CURRENT_YEAR = new Date().getFullYear();

function Footer({ language }: FooterProps) {
  const isArabic = language === "ar";

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <img
            src="/images/logo.webp"
            alt="HakunaMatata Logo"
          />

          <h2>HakunaMatata</h2>

          <p>
            {isArabic
              ? "كل احتياجات حيوانك الأليف بمكان واحد!"
              : "כל מה שחיית המחמד שלכם צריכה במקום אחד!"}
          </p>
        </div>

        <div className="footer-links">
          <h3>{isArabic ? "روابط سريعة" : "קישורים מהירים"}</h3>

          <Link to="/">{isArabic ? "الرئيسية" : "דף הבית"}</Link>
          <Link to="/products">
            {isArabic ? "المنتجات" : "מוצרים"}
          </Link>
          <Link to="/about">
            {isArabic ? "من نحن" : "מי אנחנו"}
          </Link>
          <Link to="/contact">
            {isArabic ? "تواصل معنا" : "צרו קשר"}
          </Link>
        </div>

        <div className="footer-contact">
          <h3>{isArabic ? "تواصل معنا" : "צרו קשר"}</h3>

          <a href="https://wa.me/972506911992"
             target="_blank"
             rel="noopener noreferrer">
            💬 WhatsApp
          </a>

          <a href="https://www.instagram.com/hakunamatata__pets/"
             target="_blank"
             rel="noopener noreferrer">
            📸 Instagram
          </a>

          <a href="tel:0506911992">
            📞 <span dir="ltr">050-691-1992</span>
         </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {CURRENT_YEAR} HakunaMatata.
          {isArabic
            ? " جميع الحقوق محفوظة."
            : " כל הזכויות שמורות."}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
