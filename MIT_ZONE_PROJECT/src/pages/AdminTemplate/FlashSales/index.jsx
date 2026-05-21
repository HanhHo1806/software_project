import React, { useEffect, useState, useCallback } from "react";
import client from "../../../api/client";

const STATUS_OPTIONS = ["PENDING", "ACTIVE", "ENDED"];

const STATUS_BADGE = {
  PENDING: "bg-yellow-100 text-yellow-700",
  ACTIVE: "bg-green-100 text-green-700",
  ENDED: "bg-gray-100 text-gray-500",
};

const formatPrice = (n) =>
  new Intl.NumberFormat("vi-VN").format(Math.floor(Number(n || 0)));

const formatDT = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
};

const toLocalInput = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const EMPTY_FORM = {
  productId: "",
  discountPercent: "",
  discountAmount: "",
  saleStartTime: "",
  saleEndTime: "",
  stockLimit: "",
  status: "PENDING",
};

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#e5e7eb] px-6 py-4">
          <h2 className="text-base font-bold text-[#111827]">{title}</h2>
          <button type="button" onClick={onClose} className="text-[#9ca3af] hover:text-[#374151] text-xl">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

function FlashSaleForm({ initialData, products, onSave, onCancel, saving, saveError }) {
  const [form, setForm] = useState(initialData || EMPTY_FORM);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  function handleSubmit(e) {
    e.preventDefault();
    onSave({
      productId: Number(form.productId),
      discountPercent: form.discountPercent !== "" ? Number(form.discountPercent) : null,
      discountAmount: form.discountAmount !== "" ? Number(form.discountAmount) : null,
      saleStartTime: form.saleStartTime || null,
      saleEndTime: form.saleEndTime || null,
      stockLimit: form.stockLimit !== "" ? Number(form.stockLimit) : null,
      status: form.status,
    });
  }

  const inputCls = "w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#111827]";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-xs text-[#6b7280] mb-1">Product *</label>
        <select required className={inputCls} value={form.productId} onChange={(e) => set("productId", e.target.value)}>
          <option value="">Select product</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Discount % (or leave blank)</label>
          <input type="number" min="0" max="100" step="0.01" className={inputCls}
            value={form.discountPercent} onChange={(e) => set("discountPercent", e.target.value)}
            placeholder="e.g. 15" />
        </div>
        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Discount amount ₫ (or leave blank)</label>
          <input type="number" min="0" className={inputCls}
            value={form.discountAmount} onChange={(e) => set("discountAmount", e.target.value)}
            placeholder="e.g. 500000" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Start time *</label>
          <input required type="datetime-local" className={inputCls}
            value={form.saleStartTime} onChange={(e) => set("saleStartTime", e.target.value)} />
        </div>
        <div>
          <label className="block text-xs text-[#6b7280] mb-1">End time *</label>
          <input required type="datetime-local" className={inputCls}
            value={form.saleEndTime} onChange={(e) => set("saleEndTime", e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Stock limit</label>
          <input type="number" min="0" className={inputCls}
            value={form.stockLimit} onChange={(e) => set("stockLimit", e.target.value)}
            placeholder="e.g. 50" />
        </div>
        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Status</label>
          <select className={inputCls} value={form.status} onChange={(e) => set("status", e.target.value)}>
            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {saveError && <p className="text-sm text-red-500">{saveError}</p>}

      <div className="flex gap-3 pt-1">
        <button type="submit" disabled={saving}
          className="rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1f2937] disabled:opacity-50">
          {saving ? "Saving…" : "Save"}
        </button>
        <button type="button" onClick={onCancel}
          className="rounded-xl border border-[#e5e7eb] px-5 py-2.5 text-sm font-medium text-[#374151] hover:bg-[#f3f4f6]">
          Cancel
        </button>
      </div>
    </form>
  );
}

export default function AdminFlashSales() {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [showCreate, setShowCreate] = useState(false);
  const [editSale, setEditSale] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [salesRes, prodRes] = await Promise.all([
        client.get("/flash-sales/admin/all", { params: { page, size: 20, sort: "createdAt,desc" } }),
        client.get("/products/admin/all", { params: { size: 500 } }),
      ]);
      setSales(salesRes.data?.data?.content ?? []);
      setTotalPages(salesRes.data?.data?.totalPages ?? 0);
      setProducts(prodRes.data?.data?.content ?? []);
    } catch {
      setError("Failed to load flash sales.");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchData(); }, [fetchData]);

  async function handleCreate(data) {
    setSaveError(null);
    setSaving(true);
    try {
      await client.post("/flash-sales", data);
      setShowCreate(false);
      await fetchData();
    } catch (e) {
      setSaveError(e.response?.data?.message || "Failed to create flash sale.");
    } finally {
      setSaving(false);
    }
  }

  async function handleEdit(data) {
    setSaveError(null);
    setSaving(true);
    try {
      await client.put(`/flash-sales/${editSale.id}`, data);
      setEditSale(null);
      await fetchData();
    } catch (e) {
      setSaveError(e.response?.data?.message || "Failed to update flash sale.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    setDeleteError(null);
    setDeleting(id);
    try {
      await client.delete(`/flash-sales/${id}`);
      setSales((prev) => prev.filter((s) => s.id !== id));
    } catch (e) {
      setDeleteError(e.response?.data?.message || "Failed to delete flash sale.");
    } finally {
      setDeleting(null);
    }
  }

  function toEditForm(sale) {
    return {
      productId: sale.product?.id ?? "",
      discountPercent: sale.discountPercent ?? "",
      discountAmount: sale.discountAmount ?? "",
      saleStartTime: toLocalInput(sale.saleStartTime),
      saleEndTime: toLocalInput(sale.saleEndTime),
      stockLimit: sale.stockLimit ?? "",
      status: sale.status ?? "PENDING",
    };
  }

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[#111827]">Flash Sales</h1>
        <button type="button" onClick={() => { setSaveError(null); setShowCreate(true); }}
          className="rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1f2937]">
          <i className="fa-solid fa-plus mr-2" />New flash sale
        </button>
      </div>

      {deleteError && (
        <div className="mb-4 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span>{deleteError}</span>
          <button type="button" onClick={() => setDeleteError(null)}><i className="fa-solid fa-xmark" /></button>
        </div>
      )}

      {loading ? (
        <p className="text-[#9ca3af] text-sm">Loading…</p>
      ) : error ? (
        <p className="text-red-500 text-sm">{error}</p>
      ) : sales.length === 0 ? (
        <p className="text-[#9ca3af] text-sm">No flash sales yet.</p>
      ) : (
        <div className="rounded-2xl border border-[#e5e7eb] bg-white overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e5e7eb] text-[#9ca3af] text-xs uppercase tracking-wide">
                <th className="px-5 py-3 text-left font-medium">Product</th>
                <th className="px-5 py-3 text-left font-medium">Discount</th>
                <th className="px-5 py-3 text-left font-medium">Start</th>
                <th className="px-5 py-3 text-left font-medium">End</th>
                <th className="px-5 py-3 text-left font-medium">Stock</th>
                <th className="px-5 py-3 text-left font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((sale) => (
                <tr key={sale.id} className="border-b border-[#f3f4f6] last:border-0 hover:bg-[#f9fafb]">
                  <td className="px-5 py-3 font-medium text-[#111827] max-w-[180px]">
                    <span className="block truncate">{sale.product?.name ?? "—"}</span>
                    <span className="text-xs text-[#9ca3af]">{formatPrice(sale.product?.basePrice)}đ base</span>
                  </td>
                  <td className="px-5 py-3 text-[#374151]">
                    {sale.discountPercent != null && <span>{sale.discountPercent}%</span>}
                    {sale.discountAmount != null && sale.discountPercent == null && (
                      <span>{formatPrice(sale.discountAmount)}đ</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-[#6b7280] whitespace-nowrap text-xs">{formatDT(sale.saleStartTime)}</td>
                  <td className="px-5 py-3 text-[#6b7280] whitespace-nowrap text-xs">{formatDT(sale.saleEndTime)}</td>
                  <td className="px-5 py-3 text-[#374151]">{sale.stockLimit ?? "—"}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${STATUS_BADGE[sale.status] || "bg-gray-100 text-gray-600"}`}>
                      {sale.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right whitespace-nowrap">
                    <button type="button" onClick={() => { setSaveError(null); setEditSale(sale); }}
                      className="text-xs text-[#374151] hover:text-[#111827] mr-4 font-medium">Edit</button>
                    <button type="button" disabled={deleting === sale.id} onClick={() => handleDelete(sale.id)}
                      className="text-xs text-red-400 hover:text-red-600 disabled:opacity-40 font-medium">
                      {deleting === sale.id ? "Deleting…" : "Delete"}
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
          <button type="button" disabled={page === 0} onClick={() => setPage((p) => p - 1)}
            className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-sm text-[#374151] disabled:opacity-40 hover:bg-[#f3f4f6]">
            ← Prev
          </button>
          <span className="text-sm text-[#6b7280]">Page {page + 1} of {totalPages}</span>
          <button type="button" disabled={page >= totalPages - 1} onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-sm text-[#374151] disabled:opacity-40 hover:bg-[#f3f4f6]">
            Next →
          </button>
        </div>
      )}

      {showCreate && (
        <Modal title="New Flash Sale" onClose={() => setShowCreate(false)}>
          <FlashSaleForm products={products} onSave={handleCreate} onCancel={() => setShowCreate(false)}
            saving={saving} saveError={saveError} />
        </Modal>
      )}

      {editSale && (
        <Modal title="Edit Flash Sale" onClose={() => setEditSale(null)}>
          <FlashSaleForm initialData={toEditForm(editSale)} products={products}
            onSave={handleEdit} onCancel={() => setEditSale(null)}
            saving={saving} saveError={saveError} />
        </Modal>
      )}
    </div>
  );
}
