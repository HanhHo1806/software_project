import React, { useEffect, useState, useCallback } from "react";
import client from "../../../api/client";

const FEATURED_RANK_LABEL = { 1: "Hero (1)", 2: "Sidebar (2)", 3: "Sidebar (3)" };

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

const EMPTY_FORM = {
  title: "",
  imageUrl: "",
  publishedAt: "",
  featuredRank: "",
  externalUrl: "",
  content: "",
  articleKey: "",
};

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl">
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

function NewsForm({ initialData, onSave, onCancel, saving, saveError }) {
  const [form, setForm] = useState(initialData || EMPTY_FORM);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  function handleSubmit(e) {
    e.preventDefault();
    onSave({
      title: form.title,
      imageUrl: form.imageUrl || null,
      publishedAt: form.publishedAt || null,
      featuredRank: form.featuredRank !== "" ? Number(form.featuredRank) : null,
      externalUrl: form.externalUrl || null,
      content: form.content || null,
      articleKey: form.articleKey || null,
    });
  }

  const inputCls = "w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#111827]";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-xs text-[#6b7280] mb-1">Title *</label>
        <input required className={inputCls} value={form.title}
          onChange={(e) => set("title", e.target.value)} placeholder="Article title" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Published date *</label>
          <input required type="date" className={inputCls} value={form.publishedAt}
            onChange={(e) => set("publishedAt", e.target.value)} />
        </div>
        <div>
          <label className="block text-xs text-[#6b7280] mb-1">Featured rank</label>
          <select className={inputCls} value={form.featuredRank}
            onChange={(e) => set("featuredRank", e.target.value)}>
            <option value="">List item (none)</option>
            <option value="1">Hero (1)</option>
            <option value="2">Sidebar (2)</option>
            <option value="3">Sidebar (3)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs text-[#6b7280] mb-1">Image URL</label>
        <input type="url" className={inputCls} value={form.imageUrl}
          onChange={(e) => set("imageUrl", e.target.value)} placeholder="https://…" />
      </div>

      <div>
        <label className="block text-xs text-[#6b7280] mb-1">External URL (link out)</label>
        <input type="url" className={inputCls} value={form.externalUrl}
          onChange={(e) => set("externalUrl", e.target.value)} placeholder="https://… (optional)" />
      </div>

      <div>
        <label className="block text-xs text-[#6b7280] mb-1">Article key (unique slug)</label>
        <input className={inputCls} value={form.articleKey}
          onChange={(e) => set("articleKey", e.target.value)} placeholder="e.g. iphone-16-launch (optional)" />
      </div>

      <div>
        <label className="block text-xs text-[#6b7280] mb-1">Content (HTML)</label>
        <textarea rows={6} className={`${inputCls} resize-y font-mono text-xs`}
          value={form.content} onChange={(e) => set("content", e.target.value)}
          placeholder="<p>Article body HTML…</p>" />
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

export default function AdminNews() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [showCreate, setShowCreate] = useState(false);
  const [editArticle, setEditArticle] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await client.get("/news/admin/all", {
        params: { page, size: 20, sort: "publishedAt,desc" },
      });
      setArticles(res.data?.data?.content ?? []);
      setTotalPages(res.data?.data?.totalPages ?? 0);
    } catch {
      setError("Failed to load news articles.");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchData(); }, [fetchData]);

  async function handleCreate(data) {
    setSaveError(null);
    setSaving(true);
    try {
      await client.post("/news", data);
      setShowCreate(false);
      await fetchData();
    } catch (e) {
      setSaveError(e.response?.data?.message || "Failed to create article.");
    } finally {
      setSaving(false);
    }
  }

  async function handleEdit(data) {
    setSaveError(null);
    setSaving(true);
    try {
      await client.put(`/news/${editArticle.id}`, data);
      setEditArticle(null);
      await fetchData();
    } catch (e) {
      setSaveError(e.response?.data?.message || "Failed to update article.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    setDeleteError(null);
    setDeleting(id);
    try {
      await client.delete(`/news/${id}`);
      setArticles((prev) => prev.filter((a) => a.id !== id));
    } catch (e) {
      setDeleteError(e.response?.data?.message || "Failed to delete article.");
    } finally {
      setDeleting(null);
    }
  }

  function toEditForm(a) {
    return {
      title: a.title ?? "",
      imageUrl: a.imageUrl ?? "",
      publishedAt: a.publishedAt ?? "",
      featuredRank: a.featuredRank ?? "",
      externalUrl: a.externalUrl ?? "",
      content: a.content ?? "",
      articleKey: a.articleKey ?? "",
    };
  }

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[#111827]">News</h1>
        <button type="button" onClick={() => { setSaveError(null); setShowCreate(true); }}
          className="rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1f2937]">
          <i className="fa-solid fa-plus mr-2" />New article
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
      ) : articles.length === 0 ? (
        <p className="text-[#9ca3af] text-sm">No articles yet.</p>
      ) : (
        <div className="rounded-2xl border border-[#e5e7eb] bg-white overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e5e7eb] text-[#9ca3af] text-xs uppercase tracking-wide">
                <th className="px-5 py-3 text-left font-medium w-16">Image</th>
                <th className="px-5 py-3 text-left font-medium">Title</th>
                <th className="px-5 py-3 text-left font-medium">Published</th>
                <th className="px-5 py-3 text-left font-medium">Placement</th>
                <th className="px-5 py-3 text-left font-medium">Key</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((a) => (
                <tr key={a.id} className="border-b border-[#f3f4f6] last:border-0 hover:bg-[#f9fafb]">
                  <td className="px-5 py-3">
                    {a.imageUrl ? (
                      <img src={a.imageUrl} alt="" className="w-12 h-10 object-cover rounded-lg bg-[#f3f4f6]" />
                    ) : (
                      <div className="w-12 h-10 rounded-lg bg-[#f3f4f6] flex items-center justify-center">
                        <i className="fa-solid fa-image text-[#d1d5db] text-xs" />
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3 font-medium text-[#111827] max-w-[220px]">
                    <span className="block truncate">{a.title}</span>
                  </td>
                  <td className="px-5 py-3 text-[#6b7280] whitespace-nowrap">{formatDate(a.publishedAt)}</td>
                  <td className="px-5 py-3">
                    {a.featuredRank ? (
                      <span className="rounded-full bg-blue-100 text-blue-700 px-2.5 py-1 text-[11px] font-semibold">
                        {FEATURED_RANK_LABEL[a.featuredRank] ?? `Rank ${a.featuredRank}`}
                      </span>
                    ) : (
                      <span className="text-[#9ca3af] text-xs">List</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-[#9ca3af] font-mono text-xs max-w-[120px]">
                    <span className="block truncate">{a.articleKey || "—"}</span>
                  </td>
                  <td className="px-5 py-3 text-right whitespace-nowrap">
                    <button type="button" onClick={() => { setSaveError(null); setEditArticle(a); }}
                      className="text-xs text-[#374151] hover:text-[#111827] mr-4 font-medium">Edit</button>
                    <button type="button" disabled={deleting === a.id} onClick={() => handleDelete(a.id)}
                      className="text-xs text-red-400 hover:text-red-600 disabled:opacity-40 font-medium">
                      {deleting === a.id ? "Deleting…" : "Delete"}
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
        <Modal title="New Article" onClose={() => setShowCreate(false)}>
          <NewsForm onSave={handleCreate} onCancel={() => setShowCreate(false)}
            saving={saving} saveError={saveError} />
        </Modal>
      )}

      {editArticle && (
        <Modal title="Edit Article" onClose={() => setEditArticle(null)}>
          <NewsForm initialData={toEditForm(editArticle)} onSave={handleEdit}
            onCancel={() => setEditArticle(null)} saving={saving} saveError={saveError} />
        </Modal>
      )}
    </div>
  );
}
