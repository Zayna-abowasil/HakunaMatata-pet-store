


type ContactProps = {
  language: "ar" | "he";
};

function Contact({ language }: ContactProps) {
  const isArabic = language === "ar";

  const phone = "0506911992";
  const whatsapp = "https://wa.me/972506911992";
  const instagram =
    "https://www.instagram.com/hakunamatata__pets/";

  return (
    <main className="contact-page">
      <div className="contact-heading">
        <span>🐾</span>

        <h1>{isArabic ? "تواصل معنا" : "צרו קשר"}</h1>

        <p>
          {isArabic
            ? "يسعدنا تواصلكم معنا للاستفسارات والطلبات!"
            : "נשמח לשמוע מכם לכל שאלה או הזמנה!"}
        </p>
      </div>

      <div className="contact-cards">
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <span>💬</span>
          <h2>WhatsApp</h2>
          <p>
            {isArabic ? "راسلونا على واتساب" : "שלחו לנו הודעה"}
          </p>
        </a>

        <a
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <span>📸</span>
          <h2>Instagram</h2>
          <p>
            {isArabic ? "تابعونا على إنستغرام" : "עקבו אחרינו באינסטגרם"}
          </p>
        </a>

        <a href={`tel:${phone}`} className="contact-card">
          <span>📞</span>
          <h2>{isArabic ? "اتصلوا بنا" : "התקשרו אלינו"}</h2>
          <p dir="ltr">{phone}</p>
        </a>
      </div>

      <div className="contact-store">
        <img
          src="/images/store-front.jpg"
          alt="HakunaMatata Pet Store"
        />
      </div>

    </main>
  );
}

export default Contact;
