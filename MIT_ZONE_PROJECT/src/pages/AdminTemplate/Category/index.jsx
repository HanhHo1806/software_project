import React, { useEffect, useState } from "react";
import client from "../../../api/client";

const EMPTY_FORM = { name: "", description: "", parentCategoryId: "" };

export default function AdminCategory() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState(EMPTY_FORM);
  const [editSubmitting, setEditSubmitting] = useState(false);
  const [editError, setEditError] = useState(null);

  const [deleting, setDeleting] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  async function fetchCategories() {
    try {
      const res = await client.get("/categories");
      setCategories(res.data?.data ?? []);
    } catch {
      setError("Failed to load categories.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchCategories(); }, []);

  async function handleCreate(e) {
    e.preventDefault();
    if (!form.name.trim()) { setFormError("Name is required."); return; }
    setFormError(null);
    setSubmitting(true);
    try {
      await client.post("/categories", {
        name: form.name.trim(),
        description: form.description.trim() || null,
        parentCategoryId: form.parentCategoryId ? Number(form.parentCategoryId) : null,
      });
      setForm(EMPTY_FORM);
      await fetchCategories();
    } catch (e) {
      setFormError(e.response?.data?.message || "Failed to create category.");
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(cat) {
    setEditId(cat.id);
    setEditForm({
      name: cat.name,
      description: cat.description || "",
      parentCategoryId: cat.parentCategory?.id ?? "",
    });
    setEditError(null);
  }

  async function handleEditSave(e) {
    e.preventDefault();
    if (!editForm.name.trim()) { setEditError("Name is required."); return; }
    setEditError(null);
    setEditSubmitting(true);
    try {
      await client.put(`/categories/${editId}`, {
        name: editForm.name.trim(),
        description: editForm.description.trim() || null,
        parentCategoryId: editForm.parentCategoryId ? Number(editForm.parentCategoryId) : null,
      });
      setEditId(null);
      await fetchCategories();
    } catch (e) {
      setEditError(e.response?.data?.message || "Failed to update category.");
    } finally {
      setEditSubmitting(false);
    }
  }

  async function handleDelete(id) {
    setDeleteError(null);
    setDeleting(id);
    try {
      await client.delete(`/categories/${id}`);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (e) {
      setDeleteError(e.response?.data?.message || "Failed to delete category.");
    } finally {
      setDeleting(null);
    }
  }

  const rootCategories = categories.filter((c) => !c.parentCategory);
  const inputCls =
    "rounded-xl border border-white/10 bg-[#111] px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-yellow-400/50";

  return (
    <div className="p-6 md:p-10 max-w-3xl">
      <h1 className="text-2xl font-bold text-white mb-8">Categories</h1>

      {/* Create form */}
      <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 mb-8">
        <h2 className="text-sm font-semibold text-white/60 uppercase tracking-wide mb-4">
          Add Category
        </h2>
        <form onSubmit={handleCreate} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Name *"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className={inputCls}
          />
          <input
            type="text"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            className={inputCls}
          />
          <select
            value={form.parentCategoryId}
            onChange={(e) => setForm((f) => ({ ...f, parentCategoryId: e.target.value }))}
            className={inputCls}
          >
            <option value="">No parent (root category)</option>
            {rootCategories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          {formError && <p className="text-xs text-red-400">{formError}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-yellow-400 px-5 py-2.5 text-sm font-bold text-black hover:bg-yellow-300 disabled:opacity-50 self-start"
          >
            {submitting ? "Creating…" : "Create"}
          </button>
        </form>
      </div>

      {deleteError && (
        <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400 flex justify-between">
          <span>{deleteError}</span>
          <button type="button" onClick={() => setDeleteError(null)}>
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
      )}

      {loading ? (
        <p className="text-white/40 text-sm">Loading…</p>
      ) : error ? (
        <p className="text-red-400 text-sm">{error}</p>
      ) : categories.length === 0 ? (
        <p className="text-white/40 text-sm">No categories yet.</p>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-white/40 text-xs uppercase tracking-wide">
                <th className="px-5 py-3 text-left font-medium">Name</th>
                <th className="px-5 py-3 text-left font-medium">Parent</th>
                <th className="px-5 py-3 text-left font-medium">Description</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) =>
                editId === cat.id ? (
                  /* Inline edit row */
                  <tr key={cat.id} className="border-b border-white/5 last:border-0 bg-white/3">
                    <td colSpan={4} className="px-5 py-4">
                      <form onSubmit={handleEditSave} className="flex flex-wrap gap-2 items-end">
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                          className={`${inputCls} min-w-[130px] flex-1`}
                          placeholder="Name *"
                        />
                        <input
                          type="text"
                          value={editForm.description}
                          onChange={(e) => setEditForm((f) => ({ ...f, description: e.target.value }))}
                          className={`${inputCls} min-w-[130px] flex-1`}
                          placeholder="Description"
                        />
                        <select
                          value={editForm.parentCategoryId}
                          onChange={(e) => setEditForm((f) => ({ ...f, parentCategoryId: e.target.value }))}
                          className={inputCls}
                        >
                          <option value="">No parent</option>
                          {rootCategories
                            .filter((c) => c.id !== cat.id)
                            .map((c) => (
                              <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                        <div className="flex gap-2">
                          <button
                            type="submit"
                            disabled={editSubmitting}
                            className="rounded-xl bg-yellow-400 px-4 py-2 text-xs font-bold text-black hover:bg-yellow-300 disabled:opacity-50"
                          >
                            {editSubmitting ? "Saving…" : "Save"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditId(null)}
                            className="rounded-xl border border-white/20 px-4 py-2 text-xs text-white/60 hover:text-white"
                          >
                            Cancel
                          </button>
                        </div>
                        {editError && (
                          <p className="w-full text-xs text-red-400">{editError}</p>
                        )}
                      </form>
                    </td>
                  </tr>
                ) : (
                  <tr key={cat.id} className="border-b border-white/5 last:border-0 hover:bg-white/3">
                    <td className="px-5 py-3 text-white font-medium">{cat.name}</td>
                    <td className="px-5 py-3 text-white/50">
                      {cat.parentCategory?.name ?? <span className="text-white/20">—</span>}
                    </td>
                    <td className="px-5 py-3 text-white/50 max-w-[160px] truncate">
                      {cat.description || <span className="text-white/20">—</span>}
                    </td>
                    <td className="px-5 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => startEdit(cat)}
                        className="text-xs text-yellow-400/70 hover:text-yellow-400 mr-4"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={deleting === cat.id}
                        onClick={() => handleDelete(cat.id)}
                        className="text-xs text-red-400/70 hover:text-red-400 disabled:opacity-40"
                      >
                        {deleting === cat.id ? "Deleting…" : "Delete"}
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
