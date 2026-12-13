import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import type { ChangeEvent, FormEvent } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct, type ApiProduct } from "../services/productService";
import "./AdminDashboard.css";

const UPLOAD_URL = (import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api/products").replace(/\/products\/?$/, "/upload");

const categories = [
  { id: "dogs", name: "الكلاب" },
  { id: "cats", name: "القطط" },
  { id: "birds", name: "الطيور" },
  { id: "fish", name: "الأسماك" },
  { id: "small-pets", name: "الحيوانات الصغيرة" },
];

function AdminDashboard() {
  // States
  const [productList, setProductList] = useState<ApiProduct[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [nameAr, setNameAr] = useState("");
  const [nameHe, setNameHe] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("dogs");
  const [image, setImage] = useState("");
  const [imagePublicId, setImagePublicId] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const imageInputRef = useRef<HTMLInputElement>(null);


  const [retryCount, setRetryCount] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    getProducts()
      .then((data) => { if (active) setProductList(data); })
      .catch(() => { if (active) setError("حدث خطأ أثناء تحميل المنتجات. تأكدي من تشغيل السيرفر."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [retryCount]);

  useEffect(() => {
    if (!showForm) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modalRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [showForm]);

  // Search Products
  const filteredProducts = productList.filter((product) =>
    product.nameAr.toLowerCase().includes(search.trim().toLowerCase()) ||
    product.nameHe.toLowerCase().includes(search.trim().toLowerCase())
  );

  // Statistics
  const categoryCount = new Set(
    productList.map((product) => product.category)
  ).size;

  function handleAuthError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }

  if (
    error.message === "Session expired. Please sign in again." ||
    error.message === "Access denied."
  ) {
    alert("انتهت الجلسة أو تم رفض الصلاحية. يرجى تسجيل الدخول من جديد.");

    window.location.reload();

    return true;
  }

  return false;
}

  // Image Upload
  function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("اختاري صورة JPG أو PNG أو WEBP");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("حجم الصورة لازم يكون 5MB أو أقل");
      e.target.value = "";
      return;
    }

    setSelectedImage(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

 useEffect(() => {
  if (!previewUrl) return;

  return () => {
    URL.revokeObjectURL(previewUrl);
  };
}, [previewUrl]);

  // Remove Image
 function removeImage() {
  setSelectedImage(null);
  setPreviewUrl("");
  setImage("");
  setImagePublicId("");

  if (imageInputRef.current) {
    imageInputRef.current.value = "";
  }
}
  // Reset Form
  function resetForm() {
    setNameAr("");
    setNameHe("");
    setPrice("");
    setCategory("dogs");
    removeImage();
  }

  // Close Form
  function closeForm() {
    resetForm();
    setEditingId(null);
    setShowForm(false);
  }

  // Open Add Product Form
  function openAddForm() {
    resetForm();
    setEditingId(null);
    setShowForm(true);
  }

  // Open Edit Product Form
 function openEditForm(product: ApiProduct) {
  resetForm();

  setEditingId(product._id);
  setNameAr(product.nameAr);
  setNameHe(product.nameHe);
  setPrice(String(product.price));
  setCategory(product.category);
  setImage(product.image);
  setImagePublicId(product.imagePublicId || "");
  setShowForm(true);
}

  // Delete Product
  async function handleDeleteProduct(id: string) {
    const product = productList.find(
      (item) => item._id === id
    );

    if (!product) return;

    const confirmed = window.confirm(
      `متأكدة إنك بدك تحذفي "${product.nameAr}"؟`
    );

    if (!confirmed) return;

    if (deleting) return;
    setDeleting(true);
    try {
      await deleteProduct(id);
      setProductList((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
  if (handleAuthError(error)) return;

  console.error(error);
  alert("حدث خطأ أثناء حذف المنتج");
}finally{
  setDeleting(false)
}
  
  }

  // Save Product
 
async function handleSaveProduct(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (saving) return;

  const numericPrice = Number(price);

  if (
    !nameAr.trim() ||
    !nameHe.trim() ||
    !price.trim() ||
    !Number.isFinite(numericPrice) ||
    numericPrice < 0
  ) {
    alert("تأكدي من اسم المنتج والسعر.");
    return;
  }

  setSaving(true);

  try {
    let imageUrl = image;
    let publicId = imagePublicId;

    if (selectedImage) {
      const formData = new FormData();
      formData.append("image", selectedImage);

      const response = await fetch(UPLOAD_URL, {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      if (response.status === 401) {
        throw new Error("Session expired. Please sign in again.");
      }

      if (response.status === 403) {
        throw new Error("Access denied.");
      }

      if (!response.ok) {
        throw new Error("Image upload failed");
      }

      const result = await response.json();

      if (
        typeof result.imageUrl !== "string" ||
        !result.imageUrl.startsWith("https://") ||
        typeof result.publicId !== "string" ||
        !result.publicId.trim()
      ) {
        throw new Error("Invalid image data");
      }

      imageUrl = result.imageUrl;
      publicId = result.publicId;

      // Reuse uploaded image if saving fails
      setImage(imageUrl);
      setImagePublicId(publicId);
      setSelectedImage(null);
      setPreviewUrl("");

      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    }

    const productData = {
      nameAr: nameAr.trim(),
      nameHe: nameHe.trim(),
      price: numericPrice,
      category,
      image: imageUrl.trim() || "/images/logo.webp",
      imagePublicId:
        imageUrl.trim() && imageUrl !== "/images/logo.webp"
          ? publicId
          : "",
    };

    if (editingId !== null) {
      const updated = await updateProduct(
        editingId,
        productData
      );

      setProductList((prev) =>
        prev.map((product) =>
          product._id === editingId ? updated : product
        )
      );

    } else {
      const created = await addProduct(productData);

      setProductList((prev) => [...prev, created]);
    }

    closeForm();

  } catch (error) {
    if (handleAuthError(error)) return;

    console.error(error);

    alert("حدث خطأ أثناء حفظ المنتج. تأكدي من تشغيل السيرفر وحجم الصورة.");

  } finally {
    setSaving(false);
  }
}

  return (
    <section className="admin-dashboard" dir="rtl">

      {/* Admin Header */}
      <div className="admin-header">
        <div>
          <p className="admin-subtitle">
            HAKUNAMATATA ADMIN
          </p>

          <h1>إدارة المنتجات 🐾</h1>

          <p>أهلًا في لوحة تحكم المحل</p>
        </div>

        <Link to="/" className="admin-back">
          العودة للموقع
        </Link>
      </div>

      {/* Statistics */}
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

      {/* Products Section */}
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
            disabled={loading || !!error || deleting || saving}
          >
            + إضافة منتج
          </button>
        </div>

        {/* Search */}
        <input
          className="admin-search"
          aria-label="البحث عن منتج"
          type="search"
          placeholder="ابحثي عن منتج..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Products Table */}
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
                <tr key={product._id}>

                  <td>
                    <div className="admin-product-name">
                      <img
                        src={product.image || "/images/logo.webp"}
                        loading="lazy"
                        alt={product.nameAr}
                        onError={(e) => {
                          if (!e.currentTarget.src.endsWith("/images/logo.webp")) {
                            e.currentTarget.src = "/images/logo.webp";
                          }
                        }}
                      />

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
                        disabled={loading || !!error || deleting || saving}
                      >
                        ✏️ تعديل
                      </button>

                      <button
                        type="button"
                        className="admin-delete-btn"
                        disabled={loading || !!error || deleting || saving}
                        onClick={() =>
                          handleDeleteProduct(product._id)
                        }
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

        {loading && <p>جاري تحميل المنتجات...</p>}
        {error && <div className="admin-error"><p role="alert">{error}</p><button type="button" className="admin-add" onClick={() => {
  setLoading(true);
  setError("");
  setRetryCount(n => n + 1);
}}>إعادة المحاولة</button></div>}
        {!loading && !error && filteredProducts.length === 0 && (
          <p className="admin-empty">
            ما في منتجات مطابقة للبحث.
          </p>
        )}

      </section>

      {/* Add / Edit Product Modal */}
      {showForm && (
        <div className="admin-modal-overlay">

          <div
            className="admin-modal"
            ref={modalRef}
            tabIndex={-1}
            onKeyDown={(e) => {
              if (e.key === "Escape" && !saving) {
                e.preventDefault();
                closeForm();
              }
              if (e.key === "Tab") {
                const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled), input:not(:disabled), select:not(:disabled), a[href]"));
                const first = items[0];
                const last = items[items.length - 1];
                if (!first || !last) { e.preventDefault(); return; }
                if (e.shiftKey && (document.activeElement === first || document.activeElement === e.currentTarget)) {
                  e.preventDefault(); last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                  e.preventDefault(); first.focus();
                }
              }
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-product-title"
          >

            <div className="admin-modal-header">

              <h2 id="add-product-title">
                {editingId !== null
                  ? "تعديل المنتج ✏️"
                  : "إضافة منتج جديد 🐾"}
              </h2>

              <button
                type="button"
                className="admin-close"
                aria-label="إغلاق"
                onClick={closeForm}
                disabled={saving}
              >
                ✕
              </button>

            </div>

            <form
              onSubmit={handleSaveProduct}
              className="admin-form"
            >

              {/* Arabic Name */}
              <label htmlFor="product-name-ar">
                اسم المنتج بالعربي
              </label>

              <input
                id="product-name-ar"
                type="text"
                value={nameAr}
                disabled={saving}
                onChange={(e) => setNameAr(e.target.value)}
                placeholder="مثال: طعام قطط بالتونة"
                required
              />

              {/* Hebrew Name */}
              <label htmlFor="product-name-he">
                שם המוצר בעברית
              </label>

              <input
                id="product-name-he"
                type="text"
                value={nameHe}
                disabled={saving}
                onChange={(e) => setNameHe(e.target.value)}
                placeholder="מזון לחתולים עם טונה"
                required
              />

              {/* Price */}
              <label htmlFor="product-price">
                السعر بالشيكل
              </label>

              <input
                id="product-price"
                type="number"
                min="0"
                step="0.01"
                value={price}
                disabled={saving}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="85"
                required
              />

              {/* Category */}
              <label htmlFor="product-category">
                التصنيف
              </label>

              <select
                id="product-category"
                value={category}
                disabled={saving}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              {/* Image Upload */}
              <label htmlFor="product-image">
                صورة المنتج (اختياري)
              </label>

              <input
                ref={imageInputRef}
                id="product-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                disabled={saving}
              />

              <small className="admin-image-hint">
                JPG, PNG, WEBP — Max 5MB
              </small>

              {saving && selectedImage && (
                <p>جاري رفع الصورة...</p>
              )}

              {/* Image Preview */}
              {(previewUrl || image) && (
                <div className="admin-image-preview">

                  <img
                    src={previewUrl || image}
                    alt="معاينة المنتج"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    disabled={saving}
                  >
                    إزالة الصورة
                  </button>

                </div>
              )}

              {/* Form Actions */}
              <div className="admin-form-actions">

                <button
                  type="submit"
                  className="admin-save"
                  disabled={saving}
                >
                  {saving ? "جاري الحفظ..." : editingId !== null
                    ? "حفظ التعديلات"
                    : "حفظ المنتج"}
                </button>

                <button
                  type="button"
                  className="admin-cancel"
                  onClick={closeForm}
                disabled={saving}
                >
                  إلغاء
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </section>
  );
}

export default AdminDashboard;
