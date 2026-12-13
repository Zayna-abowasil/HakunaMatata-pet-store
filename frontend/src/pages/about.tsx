import { translations } from "../translations";
import "../styles/About.css";

interface AboutProps {
  language: "ar" | "he";
}

function About({ language }: AboutProps) {
  const t = translations[language];
  const isArabic = language === "ar";

  const features = [
    {
      id: "care",
      icon: "❤️",
      title: isArabic ? "حب واهتمام" : "אהבה ודאגה",
      description: isArabic
        ? "لأن راحة حيواناتكم وسعادتها بتهمنا."
        : "כי הנוחות והאושר של חיות המחמד שלכם חשובים לנו.",
    },
    {
      id: "products",
      icon: "⭐",
      title: isArabic ? "منتجات متنوعة" : "מגוון מוצרים",
      description: isArabic
        ? "مستلزمات مختلفة لأصدقائكم الصغار."
        : "מבחר ציוד ומוצרים לחברים הקטנים שלכם.",
    },
    {
      id: "delivery",
      icon: "🚚",
      title: isArabic ? "خدمة توصيل" : "שירות משלוחים",
      description: isArabic
        ? "نوصل طلباتكم بكل سهولة."
        : "משלוחים נוחים עד אליכם.",
    },
  ];

  return (
    <section className="about-page">
      {/* Page Heading */}
      <div className="about-heading">
        <span aria-hidden="true">🐾</span>
        <h1>{t.aboutTitle}</h1>
      </div>

      {/* Our Story */}
      <div className="about-story">
        <div className="about-story-text">
          <h2>
            {isArabic
              ? "قصة HakunaMatata"
              : "הסיפור של HakunaMatata"}
          </h2>

          <p>{t.aboutText}</p>
        </div>

        <div className="about-pets-image">
          <img
            src="/images/about2.webp"
            alt={isArabic ? "كلب وقطة" : "כלב וחתול"}
            decoding="async"
          />
        </div>
      </div>

      {/* Features Heading */}
      <div className="features-heading">
        <span className="features-paw" aria-hidden="true">
          🐾
        </span>

        <h2>
          {isArabic
            ? "ليش تختار HakunaMatata؟"
            : "למה לבחור ב-HakunaMatata?"}
        </h2>

        <p>
          {isArabic
            ? "لأن أصدقاءنا الصغار بستاهلوا الأفضل!"
            : "כי לחברים הקטנים שלנו מגיע הטוב ביותר!"}
        </p>
      </div>

      {/* Features Cards */}
      <div className="about-features">
        {features.map((feature) => (
          <div className="feature-card" key={feature.id}>
            <span aria-hidden="true">{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;