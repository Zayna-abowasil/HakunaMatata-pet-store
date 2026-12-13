import "../styles/Contact.css";

interface ContactProps {
  language: "ar" | "he";
}

const PHONE = "0506911992";
const INTERNATIONAL_PHONE = "+972506911992";
const WHATSAPP = "https://wa.me/972506911992";
const INSTAGRAM =
  "https://www.instagram.com/hakunamatata__pets/";

function Contact({ language }: ContactProps) {
  const isArabic = language === "ar";

  return (
    <section className="contact-page">
      {/* Page Heading */}
      <div className="contact-heading">
        <span aria-hidden="true">🐾</span>

        <h1>{isArabic ? "تواصل معنا" : "צרו קשר"}</h1>

        <p>
          {isArabic
            ? "يسعدنا تواصلكم معنا للاستفسارات والطلبات!"
            : "נשמח לשמוע מכם לכל שאלה או הזמנה!"}
        </p>
      </div>

      {/* Contact Cards */}
      <div className="contact-cards">
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <span aria-hidden="true">💬</span>
          <h2>WhatsApp</h2>
          <p>
            {isArabic
              ? "راسلونا على واتساب"
              : "שלחו לנו הודעה"}
          </p>
        </a>

        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <span aria-hidden="true">📸</span>
          <h2>Instagram</h2>
          <p>
            {isArabic
              ? "تابعونا على إنستغرام"
              : "עקבו אחרינו באינסטגרם"}
          </p>
        </a>

        <a
          href={`tel:${INTERNATIONAL_PHONE}`}
          className="contact-card"
        >
          <span aria-hidden="true">📞</span>

          <h2>
            {isArabic ? "اتصلوا بنا" : "התקשרו אלינו"}
          </h2>

          <p dir="ltr">{PHONE}</p>
        </a>
      </div>

      {/* Store Image */}
      <div className="contact-store">
        <img
          src="/images/store-front.jpg"
          alt={
            isArabic
              ? "واجهة محل HakunaMatata"
              : "חזית חנות HakunaMatata"
          }
          decoding="async"
        />
      </div>
    </section>
  );
}

export default Contact;