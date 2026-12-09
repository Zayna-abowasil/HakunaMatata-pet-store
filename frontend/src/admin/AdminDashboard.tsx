
import { useState } from "react";
import { products, type Product } from "../data/products";
import "./AdminDashboard.css";

const categories = [
  { id: "dogs", name: "الكلاب" },
  { id: "cats", name: "القطط" },
  { id: "birds", name: "الطيور" },
  { id: "fish", name: "الأسماك" },
  { id: "small-pets", name: "الحيوانات الصغيرة" },
];

function AdminDashboard() {
  const [productList, setProductList] = useState<Product[]>(products);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [nameAr, setNameAr] = useState("");
  const [nameHe, setNameHe] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("dogs");
  const [image, setImage] = useState("");

  const filteredProducts = productList.filter((product) =>
    product.nameAr.toLowerCase().includes(search.toLowerCase())
  );

  const categoryCount = new Set(
    productList.map((product) => product.category)
  ).size;

  function resetForm() {
    setNameAr("");
    setNameHe("");
    setPrice("");
    setCategory("dogs");
    setImage("");
  }


function openAddForm() {
  resetForm();
  setEditingId(null);
  setShowForm(true);
}

function openEditForm(product: Product) {
  setEditingId(product.id);
  setNameAr(product.nameAr);
  setNameHe(product.nameHe);
  setPrice(String(product.price));
  setCategory(product.category);
  setImage(product.image);
  setShowForm(true);
}

function handleDeleteProduct(id: number) {
  const product = productList.find((item) => item.id === id);

  if (!product) return;

  const confirmed = window.confirm(
    `متأكدة إنك بدك تحذفي "${product.nameAr}"؟`
  );

  if (!confirmed) return;

  setProductList((prev) =>
    prev.filter((item) => item.id !== id)
  );
}


  
function handleSaveProduct(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const numericPrice = Number(price);

  if (
    !nameAr.trim() ||
    !nameHe.trim() ||
    !price.trim() ||
    !Number.isFinite(numericPrice) ||
    numericPrice < 0
  ) {
    alert("تأكدي من الاسم والسعر.");
    return;
  }

  const productData = {
    nameAr: nameAr.trim(),
    nameHe: nameHe.trim(),
    price: numericPrice,
    category,
    image: image.trim() || "/images/logo.webp",
  };

  if (editingId !== null) {
    // تعديل منتج موجود
    setProductList((prev) =>
      prev.map((product) =>
        product.id === editingId
          ? { ...product, ...productData }
          : product
      )
    );
  } else {
    // إضافة منتج جديد
    const newProduct: Product = {
      id: Date.now(),
      ...productData,
    };

    setProductList((prev) => [...prev, newProduct]);
  }

  resetForm();
  setEditingId(null);
  setShowForm(false);
}

  return (
    <main className="admin-dashboard" dir="rtl">
      <div className="admin-header">
        <div>
          <p className="admin-subtitle">HAKUNAMATATA ADMIN</p>
          <h1>إدارة المنتجات 🐾</h1>
          <p>أهلًا في لوحة تحكم المحل</p>
        </div>

        <a href="/" className="admin-back">
          العودة للموقع
        </a>
      </div>

      <div className="admin-stats">
        <div className="admin-stat">
          <span>📦</span>
          <h2>{productList.length}</h2>
          <p>عدد المنتجات</p>
        </div>

        <div className="admin-stat">
          <span>🐾</span>
          <h2>{categoryCount}</h2>
          <p>التصنيفات المستخدمة</p>
        </div>

        <div className="admin-stat">
          <span>🛍️</span>
          <h2>HakunaMatata</h2>
          <p>اسم المحل</p>
        </div>
      </div>

      <section className="admin-products">
        <div className="admin-products-header">
          <div>
            <h2>قائمة المنتجات</h2>
            <p>إدارة المنتجات الموجودة حاليًا</p>
          </div>

          <button
            type="button"
            className="admin-add"
            onClick={openAddForm}
          >
            + إضافة منتج
          </button>
        </div>

        <input
          className="admin-search"
          type="search"
          placeholder="ابحثي عن منتج..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>المنتج</th>
                <th>التصنيف</th>
                <th>السعر</th>
                <th>الإجراءات</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="admin-product-name">
                      <img src={product.image} alt="" />
                      <span>{product.nameAr}</span>
                    </div>
                  </td>

                  <td>
                    {categories.find(
                      (item) => item.id === product.category
                    )?.name || product.category}
                  </td>

                  <td>₪{product.price}</td>

                  
<td>
  <div className="admin-actions">
    <button
      type="button"
      className="admin-edit-btn"
      onClick={() => openEditForm(product)}
    >
      ✏️ تعديل
    </button>

    <button
      type="button"
      className="admin-delete-btn"
      onClick={() => handleDeleteProduct(product.id)}
    >
      🗑️ حذف
    </button>
  </div>
</td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <p className="admin-empty">
            ما في منتجات مطابقة للبحث.
          </p>
        )}
      </section>

      {showForm && (
        <div className="admin-modal-overlay">
          <div
            className="admin-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-product-title"
          >
            <div className="admin-modal-header">
<h2 id="add-product-title">
  {editingId !== null ? "تعديل المنتج ✏️" : "إضافة منتج جديد 🐾"}
</h2>
              <button
                type="button"
                className="admin-close"
                aria-label="إغلاق"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="admin-form">
              <label htmlFor="product-name-ar">اسم المنتج بالعربي</label>
              <input
                id="product-name-ar"
                type="text"
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                placeholder="مثال: طعام قطط بالتونة"
                required
              />

              <label htmlFor="product-name-he">שם המוצר בעברית</label>
              <input
                id="product-name-he"
                type="text"
                value={nameHe}
                onChange={(e) => setNameHe(e.target.value)}
                placeholder="מזון לחתולים עם טונה"
                required
              />

              <label htmlFor="product-price">السعر بالشيكل</label>
              <input
                id="product-price"
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="85"
                required
              />

              <label htmlFor="product-category">التصنيف</label>
              <select
                id="product-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <label htmlFor="product-image">رابط الصورة (اختياري)</label>
              <input
                id="product-image"
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="/images/products/cat-food.jpg"
              />

              <div className="admin-form-actions">
                <button type="submit" className="admin-save">
  {editingId !== null ? "حفظ التعديلات" : "حفظ المنتج"}
</button>

                <button
                  type="button"
                  className="admin-cancel"
                  onClick={() => setShowForm(false)}
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default AdminDashboard;
