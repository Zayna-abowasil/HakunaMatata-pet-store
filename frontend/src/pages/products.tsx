


import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data/products";

type ProductsProps = {
  language: "ar" | "he";
};

function Products({ language }: ProductsProps) {
  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const isArabic = language === "ar";
  const category = searchParams.get("category") || "all";

  const categories = [
    { id: "all", ar: "الكل", he: "הכל" },
    { id: "dogs", ar: "الكلاب", he: "כלבים" },
    { id: "cats", ar: "القطط", he: "חתולים" },
    { id: "birds", ar: "الطيور", he: "ציפורים" },
    { id: "fish", ar: "الأسماك", he: "דגים" },
    { id: "small-pets", ar: "القوارض والأرانب", he: "מכרסמים וארנבים" },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "all" || product.category === category;

    const productName = isArabic
      ? product.nameAr
      : product.nameHe;

    return (
      matchesCategory &&
      productName.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <main className="products-page">
      <div className="products-heading">
        <span>🐾</span>
        <h1>{isArabic ? "منتجاتنا" : "המוצרים שלנו"}</h1>
        <p>
          {isArabic
            ? "كل احتياجات حيوانك الأليف بمكان واحد!"
            : "כל מה שחיית המחמד שלכם צריכה במקום אחד!"}
        </p>
      </div>

      <div className="products-controls">
        <input
          type="search"
          placeholder={
            isArabic ? "ابحث عن منتج..." : "חיפוש מוצר..."
          }
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="products-categories">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              className={
                category === item.id ? "active" : ""
              }
              onClick={() =>
                setSearchParams(
                  item.id === "all"
                    ? {}
                    : { category: item.id }
                )
              }
            >
              {isArabic ? item.ar : item.he}
            </button>
          ))}
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => {
          const productName = isArabic
            ? product.nameAr
            : product.nameHe;

          const message = isArabic
            ? `مرحبا، بدي أستفسر عن ${productName}`
            : `שלום, אשמח לברר לגבי ${productName}`;

          return (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={productName} />
              </div>

              <div className="product-info">
                <h2>{productName}</h2>

                <p className="product-price">
                  ₪{product.price}
                </p>

                <a
                  href={`https://wa.me/972506911992?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="product-whatsapp"
                >
                  💬 {isArabic ? "استفسر عبر واتساب" : "בירור בוואטסאפ"}
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <p className="products-empty">
          {isArabic
            ? "ما لقينا منتجات بهذا التصنيف."
            : "לא נמצאו מוצרים בקטגוריה זו."}
        </p>
      )}
    </main>
  );
}

export default Products;
