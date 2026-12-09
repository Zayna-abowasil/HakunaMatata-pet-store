

import { translations } from "../translations";

type Language = "ar" | "he";

type HomeProps = {
  language: Language;
};

function Home({ language }: HomeProps) {
  const t = translations[language];

  const categories = [
    { id: "dogs", name: t.dogs, image: "/images/dog.jpg" },
    { id: "cats", name: t.cats, image: "/images/cat.jpg" },
    { id: "birds", name: t.birds, image: "/images/birds.jpg" },
    { id: "fish", name: t.fish, image: "/images/fish.jpg" },
    {
      id: "small-pets",
      name: t.smallPets,
      image: "/images/small-pets.jpg",
    },
  ];

  return (
    <>
      <main id="home" className="hero">
        <div className="hero-content">
          <h2>{t.welcome}</h2>
          <p>{t.description}</p>

          <a href="#products" className="hero-button">
            {t.explore}
          </a>
        </div>

        <div className="hero-image">
          <img
            src="/images/hero-pets.png.jpg"
            alt="HakunaMatata Pets"
          />
        </div>
      </main>

      <section id="products" className="categories-section">
        <h2>{t.categoriesTitle}</h2>

        <div className="categories-grid">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`/products?category=${category.id}`}
              className="category-card"
            >
              <img src={category.image} alt={category.name} />
              <h3>{category.name}</h3>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
