import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  getProducts,
  type ApiProduct,
} from "../services/productService";
import "../styles/Products.css";

interface ProductsProps {
  language: "ar" | "he";
}

const WHATSAPP_URL = "https://wa.me/972506911992";
const FALLBACK_IMAGE = "/images/logo.webp";

const categories = [
  { id: "all", ar: "الكل", he: "הכל" },
  { id: "dogs", ar: "الكلاب", he: "כלבים" },
  { id: "cats", ar: "القطط", he: "חתולים" },
  { id: "birds", ar: "الطيور", he: "ציפורים" },
  { id: "fish", ar: "الأسماك", he: "דגים" },
  {
    id: "small-pets",
    ar: "القوارض والأرانب",
    he: "מכרסמים וארנבים",
  },
];

function Products({ language }: ProductsProps) {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [searchParams, setSearchParams] = useSearchParams();

  const isArabic = language === "ar";

  const requestedCategory =
    searchParams.get("category") || "all";

  const category = categories.some(
    (item) => item.id === requestedCategory
  )
    ? requestedCategory
    : "all";

  // Load products
  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      try {
        setLoading(true);
        setError(false);

        const data = await getProducts();

        if (!cancelled) {
          setProducts(data);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to load products:", error);
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  // Search and category filtering
  const searchTerm = search.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "all" || product.category === category;

    const matchesSearch =
      product.nameAr.toLowerCase().includes(searchTerm) ||
      product.nameHe.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  const priceFormatter = new Intl.NumberFormat("he-IL", {
    style: "currency",
    currency: "ILS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  function changeCategory(id: string) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);

      if (id === "all") {
        next.delete("category");
      } else {
        next.set("category", id);
      }

      return next;
    });
  }

  return (
    <section className="products-page">
      {/* Page Heading */}
      <div className="products-heading">
        <span aria-hidden="true">🐾</span>

        <h1>
          {isArabic ? "منتجاتنا" : "המוצרים שלנו"}
        </h1>

        <p>
          {isArabic
            ? "كل احتياجات حيوانك الأليف بمكان واحد!"
            : "כל מה שחיית המחמד שלכם צריכה במקום אחד!"}
        </p>
      </div>

      {/* Search and Categories */}
      <div className="products-controls">
        <input
          type="search"
          aria-label={
            isArabic ? "البحث عن منتج" : "חיפוש מוצר"
          }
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
              aria-pressed={category === item.id}
              className={
                category === item.id ? "active" : ""
              }
              onClick={() => changeCategory(item.id)}
            >
              {isArabic ? item.ar : item.he}
            </button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="products-status" role="status">
          <div
            className="products-spinner"
            aria-hidden="true"
          />

          <p>
            {isArabic
              ? "جاري تحميل المنتجات..."
              : "טוען מוצרים..."}
          </p>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="products-status">
          <p role="alert">
            {isArabic
              ? "تعذر تحميل المنتجات، يرجى المحاولة مرة أخرى."
              : "טעינת המוצרים נכשלה, אנא נסו שוב."}
          </p>

          <button
            type="button"
            className="products-retry"
            onClick={() =>
              setRetryCount((previous) => previous + 1)
            }
          >
            {isArabic ? "إعادة المحاولة" : "נסה שוב"}
          </button>
        </div>
      )}

      {/* Products */}
      {!loading && !error && (
        <>
          <p
            className="products-count"
            role="status"
          >
            {isArabic
              ? `عدد المنتجات: ${filteredProducts.length}`
              : `מספר מוצרים: ${filteredProducts.length}`}
          </p>

          <div className="products-grid">
            {filteredProducts.map((product) => {
              const productName = isArabic
                ? product.nameAr
                : product.nameHe;

              const message = isArabic
                ? `مرحبا، بدي أستفسر عن ${productName}`
                : `שלום, אשמח לברר לגבי ${productName}`;

              return (
                <article
                  className="product-card"
                  key={product._id}
                >
                  <div className="product-image">
                    <img
                      src={product.image || FALLBACK_IMAGE}
                      alt={productName}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        if (
                          !e.currentTarget.src.endsWith(
                            FALLBACK_IMAGE
                          )
                        ) {
                          e.currentTarget.src =
                            FALLBACK_IMAGE;
                        }
                      }}
                    />
                  </div>

                  <div className="product-info">
                    <h2>{productName}</h2>

                    <p
                      className="product-price"
                      dir="ltr"
                    >
                      {priceFormatter.format(product.price)}
                    </p>

                    <a
                      href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="product-whatsapp"
                    >
                      <span aria-hidden="true">💬</span>{" "}
                      {isArabic
                        ? "استفسر عبر واتساب"
                        : "בירור בוואטסאפ"}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="products-status">
              <span
                className="products-empty-icon"
                aria-hidden="true"
              >
                🐾
              </span>

              <p>
                {isArabic
                  ? "ما لقينا منتجات مطابقة."
                  : "לא נמצאו מוצרים מתאימים."}
              </p>

              {(search || category !== "all") && (
                <button
                  type="button"
                  className="products-retry"
                  onClick={() => {
                    setSearch("");
                    changeCategory("all");
                  }}
                >
                  {isArabic
                    ? "عرض جميع المنتجات"
                    : "הצגת כל המוצרים"}
                </button>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Products;