import React, { useEffect, useState, useCallback } from "react";
import client from "../../../api/client";

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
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

export default function AdminStaff() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", fullName: "" });
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState(null);

  const [demoting, setDemoting] = useState(null);
  const [actionError, setActionError] = useState(null);

  const fetchAdmins = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await client.get("/users", { params: { page, size: 20, sort: "createdAt,desc" } });
      const data = res.data?.data;
      const all = data?.content ?? [];
      setAdmins(all.filter((u) => u.role === "ADMIN"));
      setTotalPages(data?.totalPages ?? 0);
      setTotalElements(all.filter((u) => u.role === "ADMIN").length);
    } catch {
      setError("Failed to load staff.");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchAdmins(); }, [fetchAdmins]);

  async function handleCreate(e) {
    e.preventDefault();
    setCreateError(null);
    setCreating(true);
    try {
      await client.post("/users", { ...form, role: "ADMIN" });
      setShowCreate(false);
      setForm({ email: "", password: "", fullName: "" });
      await fetchAdmins();
    } catch (err) {
      setCreateError(err.response?.data?.message || "Failed to create admin account.");
    } finally {
      setCreating(false);
    }
  }

  async function handleDemote(userId) {
    setActionError(null);
    setDemoting(userId);
    try {
      await client.put(`/users/${userId}/role`, { role: "CUSTOMER" });
      setAdmins((prev) => prev.filter((u) => u.id !== userId));
    } catch (err) {
      setActionError(err.response?.data?.message || "Failed to demote user.");
    } finally {
      setDemoting(null);
    }
  }

  const inputCls = "w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#111827]";

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Staff</h1>
          {!loading && <p className="text-sm text-[#9ca3af] mt-0.5">{totalElements} admin accounts</p>}
        </div>
        <button type="button" onClick={() => { setCreateError(null); setShowCreate(true); }}
          className="rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1f2937]">
          <i className="fa-solid fa-plus mr-2" />Add staff member
        </button>
      </div>

      {actionError && (
        <div className="mb-4 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span>{actionError}</span>
          <button type="button" onClick={() => setActionError(null)}><i className="fa-solid fa-xmark" /></button>
        </div>
      )}

      {loading ? (
        <p className="text-[#9ca3af] text-sm">Loading…</p>
      ) : error ? (
        <p className="text-red-500 text-sm">{error}</p>
      ) : admins.length === 0 ? (
        <p className="text-[#9ca3af] text-sm">No admin accounts found.</p>
      ) : (
        <div className="rounded-2xl border border-[#e5e7eb] bg-white overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e5e7eb] text-[#9ca3af] text-xs uppercase tracking-wide">
                <th className="px-5 py-3 text-left font-medium">ID</th>
                <th className="px-5 py-3 text-left font-medium">Name</th>
                <th className="px-5 py-3 text-left font-medium">Email</th>
                <th className="px-5 py-3 text-left font-medium">Login via</th>
                <th className="px-5 py-3 text-left font-medium">Added</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((u) => (
                <tr key={u.id} className="border-b border-[#f3f4f6] last:border-0 hover:bg-[#f9fafb]">
                  <td className="px-5 py-3 text-[#9ca3af] font-mono text-xs">#{u.id}</td>
                  <td className="px-5 py-3 font-medium text-[#111827]">{u.fullName || "—"}</td>
                  <td className="px-5 py-3 text-[#374151]">{u.email}</td>
                  <td className="px-5 py-3">
                    {u.provider ? (
                      <span className="rounded-full bg-blue-100 text-blue-700 px-2.5 py-1 text-[11px] font-semibold capitalize">{u.provider}</span>
                    ) : (
                      <span className="text-[#9ca3af] text-xs">Email / Password</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-[#6b7280] whitespace-nowrap">{formatDate(u.createdAt)}</td>
                  <td className="px-5 py-3 text-right">
                    <button type="button" disabled={demoting === u.id} onClick={() => handleDemote(u.id)}
                      className="text-xs text-orange-500 hover:text-orange-700 disabled:opacity-40 font-medium">
                      {demoting === u.id ? "Demoting…" : "Demote to Customer"}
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
            className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-sm text-[#374151] disabled:opacity-40 hover:bg-[#f3f4f6]">← Prev</button>
          <span className="text-sm text-[#6b7280]">Page {page + 1} of {totalPages}</span>
          <button type="button" disabled={page >= totalPages - 1} onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-sm text-[#374151] disabled:opacity-40 hover:bg-[#f3f4f6]">Next →</button>
        </div>
      )}

      {showCreate && (
        <Modal title="Add Staff Member" onClose={() => setShowCreate(false)}>
          <form onSubmit={handleCreate} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs text-[#6b7280] mb-1">Full name</label>
              <input className={inputCls} value={form.fullName}
                onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))} placeholder="Optional" />
            </div>
            <div>
              <label className="block text-xs text-[#6b7280] mb-1">Email *</label>
              <input required type="email" className={inputCls} value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
            </div>
            <div>
              <label className="block text-xs text-[#6b7280] mb-1">Password *</label>
              <input required type="password" minLength={6} className={inputCls} value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                placeholder="Min. 6 characters" />
            </div>
            {createError && <p className="text-sm text-red-500">{createError}</p>}
            <div className="flex gap-3 pt-1">
              <button type="submit" disabled={creating}
                className="rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1f2937] disabled:opacity-50">
                {creating ? "Creating…" : "Create admin account"}
              </button>
              <button type="button" onClick={() => setShowCreate(false)}
                className="rounded-xl border border-[#e5e7eb] px-5 py-2.5 text-sm font-medium text-[#374151] hover:bg-[#f3f4f6]">
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
