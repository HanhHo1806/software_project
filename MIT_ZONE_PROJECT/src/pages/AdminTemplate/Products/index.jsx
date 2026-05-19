import React, { useEffect, useState, useCallback } from "react";
import client from "../../../api/client";

const STATUS_OPTIONS = ["ACTIVE", "INACTIVE", "DISCONTINUED"];

const EMPTY_FORM = {
  name: "",
  description: "",
  categoryId: "",
  basePrice: "",
  originalPrice: "",
  stockQuantity: "",
  status: "ACTIVE",
  imageUrl: "",
};

const EMPTY_VARIANT = {
  variantName: "",
  variantValue: "",
  priceAdjustment: "0",
  stockQuantity: "",
  sku: "",
};

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#e5e7eb] px-6 py-4">
          <h2 className="text-base font-bold text-[#111827]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-[#9ca3af] hover:text-[#374151] text-xl leading-none"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

function ProductForm({ initialData, categories, onSave, onCancel, saving, saveError }) {
  const [form, setForm] = useState(initialData || EMPTY_FORM);
  const [variants, setVariants] = useState(initialData?.variants || []);
  const [variantDraft, setVariantDraft] = useState(EMPTY_VARIANT);

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function addVariant() {
    if (!variantDraft.variantName.trim()) return;
    setVariants((v) => [...v, { ...variantDraft, id: null }]);
    setVariantDraft(EMPTY_VARIANT);
  }

  function removeVariant(idx) {
    setVariants((v) => v.filter((_, i) => i !== idx));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave({
      ...form,
      categoryId: Number(form.categoryId),
      basePrice: Number(form.basePrice),
      originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
      stockQuantity: form.stockQuantity !== "" ? Number(form.stockQuantity) : 0,
      variants: variants.map((v) => ({
        ...v,
        priceAdjustment: Number(v.priceAdjustment || 0),
        stockQuantity: Number(v.stockQuantity || 0),
      })),
    });
  }

  const inputCls =
    "w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#111827]";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <label className="block text-xs text-[#6b7280] mb-1">Product name *</label>
          <input
            required
            className={inputCls}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="e.g. iPhone 16 Pro"
          />
        </div>

        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Category *</label>
          <select
            required
            className={inputCls}
            value={form.categoryId}
            onChange={(e) => set("categoryId", e.target.value)}
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Status</label>
          <select
            className={inputCls}
            value={form.status}
            onChange={(e) => set("status", e.target.value)}
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Base price (₫) *</label>
          <input
            required
            type="number"
            min="0"
            className={inputCls}
            value={form.basePrice}
            onChange={(e) => set("basePrice", e.target.value)}
            placeholder="e.g. 29990000"
          />
        </div>

        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Original price (₫)</label>
          <input
            type="number"
            min="0"
            className={inputCls}
            value={form.originalPrice}
            onChange={(e) => set("originalPrice", e.target.value)}
            placeholder="Leave blank if no discount"
          />
        </div>

        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Stock quantity</label>
          <input
            type="number"
            min="0"
            className={inputCls}
            value={form.stockQuantity}
            onChange={(e) => set("stockQuantity", e.target.value)}
            placeholder="0"
          />
        </div>

        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Image URL</label>
          <input
            type="url"
            className={inputCls}
            value={form.imageUrl}
            onChange={(e) => set("imageUrl", e.target.value)}
            placeholder="https://…"
          />
        </div>

        <div className="col-span-2">
          <label className="block text-xs text-[#6b7280] mb-1">Description</label>
          <textarea
            rows={3}
            className={`${inputCls} resize-none`}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </div>
      </div>

      {/* Variants section */}
      <div className="rounded-xl border border-[#e5e7eb] p-4">
        <p className="text-xs font-semibold text-[#6b7280] uppercase tracking-wide mb-3">
          Variants
        </p>

        {variants.length > 0 && (
          <div className="mb-3 space-y-2">
            {variants.map((v, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-lg bg-[#f9fafb] border border-[#e5e7eb] px-3 py-2 text-sm"
              >
                <span className="text-[#374151]">
                  {v.variantName}: {v.variantValue}
                  {v.sku ? ` (${v.sku})` : ""}
                  {" — "}
                  {v.stockQuantity} in stock
                </span>
                <button
                  type="button"
                  onClick={() => removeVariant(idx)}
                  className="text-red-400 hover:text-red-600 text-xs ml-3"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <input
            className={inputCls}
            value={variantDraft.variantName}
            onChange={(e) => setVariantDraft((d) => ({ ...d, variantName: e.target.value }))}
            placeholder="Name (e.g. Storage)"
          />
          <input
            className={inputCls}
            value={variantDraft.variantValue}
            onChange={(e) => setVariantDraft((d) => ({ ...d, variantValue: e.target.value }))}
            placeholder="Value (e.g. 256GB)"
          />
          <input
            type="number"
            className={inputCls}
            value={variantDraft.priceAdjustment}
            onChange={(e) => setVariantDraft((d) => ({ ...d, priceAdjustment: e.target.value }))}
            placeholder="Price adjustment"
          />
          <input
            type="number"
            min="0"
            className={inputCls}
            value={variantDraft.stockQuantity}
            onChange={(e) => setVariantDraft((d) => ({ ...d, stockQuantity: e.target.value }))}
            placeholder="Stock"
          />
          <input
            className={inputCls}
            value={variantDraft.sku}
            onChange={(e) => setVariantDraft((d) => ({ ...d, sku: e.target.value }))}
            placeholder="SKU (optional)"
          />
          <button
            type="button"
            onClick={addVariant}
            className="rounded-xl border border-[#111827] bg-white px-3 py-2 text-xs font-semibold text-[#111827] hover:bg-[#f3f4f6]"
          >
            + Add variant
          </button>
        </div>
      </div>

      {saveError && (
        <p className="text-sm text-red-500">{saveError}</p>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1f2937] disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save product"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-[#e5e7eb] px-5 py-2.5 text-sm font-medium text-[#374151] hover:bg-[#f3f4f6]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [showCreate, setShowCreate] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  const [deleting, setDeleting] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  const formatPrice = (n) =>
    new Intl.NumberFormat("vi-VN").format(Math.floor(Number(n || 0)));

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [prodRes, catRes] = await Promise.all([
        client.get("/products/admin/all", { params: { page, size: 20, sort: "createdAt,desc" } }),
        client.get("/categories"),
      ]);
      setProducts(prodRes.data?.data?.content ?? []);
      setTotalPages(prodRes.data?.data?.totalPages ?? 0);
      setCategories(catRes.data?.data ?? []);
    } catch {
      setError("Failed to load products.");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchData(); }, [fetchData]);

  async function handleCreate(data) {
    setSaveError(null);
    setSaving(true);
    try {
      await client.post("/products", data);
      setShowCreate(false);
      await fetchData();
    } catch (e) {
      setSaveError(e.response?.data?.message || "Failed to create product.");
    } finally {
      setSaving(false);
    }
  }

  async function handleEdit(data) {
    setSaveError(null);
    setSaving(true);
    try {
      await client.put(`/products/${editProduct.id}`, data);
      setEditProduct(null);
      await fetchData();
    } catch (e) {
      setSaveError(e.response?.data?.message || "Failed to update product.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    setDeleteError(null);
    setDeleting(id);
    try {
      await client.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (e) {
      setDeleteError(e.response?.data?.message || "Failed to delete product.");
    } finally {
      setDeleting(null);
    }
  }

  const STATUS_BADGE = {
    ACTIVE: "bg-green-100 text-green-700",
    INACTIVE: "bg-yellow-100 text-yellow-700",
    DISCONTINUED: "bg-red-100 text-red-600",
  };

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[#111827]">Products</h1>
        <button
          type="button"
          onClick={() => { setSaveError(null); setShowCreate(true); }}
          className="rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1f2937]"
        >
          <i className="fa-solid fa-plus mr-2" />
          New product
        </button>
      </div>

      {deleteError && (
        <div className="mb-4 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span>{deleteError}</span>
          <button type="button" onClick={() => setDeleteError(null)}>
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
      )}

      {loading ? (
        <p className="text-[#9ca3af] text-sm">Loading…</p>
      ) : error ? (
        <p className="text-red-500 text-sm">{error}</p>
      ) : products.length === 0 ? (
        <p className="text-[#9ca3af] text-sm">No products yet.</p>
      ) : (
        <div className="rounded-2xl border border-[#e5e7eb] bg-white overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e5e7eb] text-[#9ca3af] text-xs uppercase tracking-wide">
                <th className="px-5 py-3 text-left font-medium w-16">Image</th>
                <th className="px-5 py-3 text-left font-medium">Name</th>
                <th className="px-5 py-3 text-left font-medium">Category</th>
                <th className="px-5 py-3 text-left font-medium">Price</th>
                <th className="px-5 py-3 text-left font-medium">Stock</th>
                <th className="px-5 py-3 text-left font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-[#f3f4f6] last:border-0 hover:bg-[#f9fafb]"
                >
                  <td className="px-5 py-3">
                    {p.imageUrl ? (
                      <img
                        src={p.imageUrl}
                        alt=""
                        className="w-10 h-10 object-contain rounded-lg bg-[#f3f4f6]"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-[#f3f4f6] flex items-center justify-center">
                        <i className="fa-solid fa-image text-[#d1d5db] text-xs" />
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3 font-medium text-[#111827] max-w-[200px]">
                    <span className="block truncate">{p.name}</span>
                    {p.variants?.length > 0 && (
                      <span className="text-xs text-[#9ca3af]">{p.variants.length} variants</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-[#6b7280]">{p.categoryName || "—"}</td>
                  <td className="px-5 py-3 text-[#111827] whitespace-nowrap">
                    {formatPrice(p.basePrice)}đ
                  </td>
                  <td className="px-5 py-3 text-[#374151]">{p.stockQuantity ?? 0}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        STATUS_BADGE[p.status] || "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => { setSaveError(null); setEditProduct(p); }}
                      className="text-xs text-[#374151] hover:text-[#111827] mr-4 font-medium"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      disabled={deleting === p.id}
                      onClick={() => handleDelete(p.id)}
                      className="text-xs text-red-400 hover:text-red-600 disabled:opacity-40 font-medium"
                    >
                      {deleting === p.id ? "Deleting…" : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-5 flex items-center gap-2">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
            className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-sm text-[#374151] disabled:opacity-40 hover:bg-[#f3f4f6]"
          >
            ← Prev
          </button>
          <span className="text-sm text-[#6b7280]">
            Page {page + 1} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-sm text-[#374151] disabled:opacity-40 hover:bg-[#f3f4f6]"
          >
            Next →
          </button>
        </div>
      )}

      {showCreate && (
        <Modal title="New Product" onClose={() => setShowCreate(false)}>
          <ProductForm
            categories={categories}
            onSave={handleCreate}
            onCancel={() => setShowCreate(false)}
            saving={saving}
            saveError={saveError}
          />
        </Modal>
      )}

      {editProduct && (
        <Modal title="Edit Product" onClose={() => setEditProduct(null)}>
          <ProductForm
            initialData={{
              name: editProduct.name || "",
              description: editProduct.description || "",
              categoryId: editProduct.categoryId || "",
              basePrice: editProduct.basePrice || "",
              originalPrice: editProduct.originalPrice || "",
              stockQuantity: editProduct.stockQuantity ?? "",
              status: editProduct.status || "ACTIVE",
              imageUrl: editProduct.imageUrl || "",
              variants: editProduct.variants || [],
            }}
            categories={categories}
            onSave={handleEdit}
            onCancel={() => setEditProduct(null)}
            saving={saving}
            saveError={saveError}
          />
        </Modal>
      )}
    </div>
  );
}
