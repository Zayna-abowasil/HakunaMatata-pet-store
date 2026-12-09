
import { translations } from "../translations";

type AboutProps = {
  language: "ar" | "he";
};

function About({ language }: AboutProps) {
  const t = translations[language];

  const features = [
    {
      icon: "❤️",
      title: language === "ar" ? "حب واهتمام" : "אהבה ודאגה",
      description:
        language === "ar"
          ? "لأن راحة حيواناتكم وسعادتها بتهمنا."
          : "כי הנוחות והאושר של חיות המחמד שלכם חשובים לנו.",
    },
    {
      icon: "⭐",
      title: language === "ar" ? "منتجات متنوعة" : "מגוון מוצרים",
      description:
        language === "ar"
          ? "مستلزمات مختلفة لأصدقائكم الصغار."
          : "מבחר ציוד ומוצרים לחברים הקטנים שלכם.",
    },
    {
      icon: "🚚",
      title: language === "ar" ? "خدمة توصيل" : "שירות משלוחים",
      description:
        language === "ar"
          ? "نوصل طلباتكم بكل سهولة."
          : "משלוחים נוחים עד אליכם.",
    },
  ];

  return (
    <main className="about-page">
      <div className="about-heading">
        <span>🐾</span>
        <h1>{t.aboutTitle}</h1>
      </div>

      <div className="about-story">
        <div className="about-story-text">
          <h2>
            {language === "ar"
              ? "قصة HakunaMatata"
              : "הסיפור של HakunaMatata"}
          </h2>
          <p>{t.aboutText}</p>
        </div>

        <div className="about-pets-image">
          <img
            src="/images/about2.webp"
            alt="Dog and cat"
          />
        </div>
      </div>


<div className="features-heading">
  <span className="features-paw">🐾</span>

  <h2>
    {language === "ar"
      ? "ليش تختار HakunaMatata؟"
      : "למה לבחור ב-HakunaMatata?"}
  </h2>

  <p>
    {language === "ar"
      ? "لأن أصدقاءنا الصغار بستاهلوا الأفضل!"
      : "כי לחברים הקטנים שלנו מגיע הטוב ביותר!"}
  </p>
</div>


      <div className="about-features">
        {features.map((feature) => (
          <div className="feature-card" key={feature.title}>
            <span>{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default About;
