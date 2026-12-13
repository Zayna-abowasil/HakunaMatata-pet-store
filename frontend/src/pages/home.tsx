import { Link } from "react-router-dom";
import { translations } from "../translations";
import "../styles/Home.css";

type Language = "ar" | "he";

interface HomeProps {
  language: Language;
}

function Home({ language }: HomeProps) {
  const t = translations[language];

  const categories = [
    {
      id: "dogs",
      name: t.dogs,
      image: "/images/dog.jpg",
    },
    {
      id: "cats",
      name: t.cats,
      image: "/images/cat.jpg",
    },
    {
      id: "birds",
      name: t.birds,
      image: "/images/birds.jpg",
    },
    {
      id: "fish",
      name: t.fish,
      image: "/images/fish.jpg",
    },
    {
      id: "small-pets",
      name: t.smallPets,
      image: "/images/small-pets.jpg",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>{t.welcome}</h1>

          <p>{t.description}</p>

          <a href="#products" className="hero-button">
            {t.explore}
          </a>
        </div>

        <div className="hero-image">
          <img
            src="/images/hero-pets.png.jpg"
            alt="HakunaMatata Pets"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* Animal Categories */}
      <section id="products" className="categories-section">
        <h2>{t.categoriesTitle}</h2>

        <div className="categories-grid">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="category-card"
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                decoding="async"
              />

              <h3>{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;