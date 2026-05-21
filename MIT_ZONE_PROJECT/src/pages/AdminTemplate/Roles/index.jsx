import React, { useEffect, useState, useCallback } from "react";
import client from "../../../api/client";

const ROLE_OPTIONS = ["CUSTOMER", "ADMIN"];
const ROLE_BADGE = {
  CUSTOMER: "bg-blue-100 text-blue-700",
  ADMIN: "bg-purple-100 text-purple-700",
};
const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

function ResetPasswordModal({ user, onClose }) {
  const [pw, setPw] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await client.put(`/users/${user.id}/password`, { newPassword: pw });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#e5e7eb] px-6 py-4">
          <h2 className="text-base font-bold text-[#111827]">Reset Password</h2>
          <button type="button" onClick={onClose} className="text-[#9ca3af] hover:text-[#374151] text-xl">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <div className="px-6 py-5">
          {success ? (
            <div className="text-center py-4">
              <i className="fa-solid fa-circle-check text-green-500 text-3xl mb-3 block" />
              <p className="text-sm text-[#374151]">Password updated for <strong>{user.email}</strong>.</p>
              <button type="button" onClick={onClose}
                className="mt-4 rounded-xl bg-[#111827] px-5 py-2 text-sm font-bold text-white hover:bg-[#1f2937]">
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <p className="text-sm text-[#6b7280]">
                Setting a new password for <strong className="text-[#111827]">{user.email}</strong>.
                Make sure to share it securely with the customer.
              </p>
              <div>
                <label className="block text-xs text-[#6b7280] mb-1">New password *</label>
                <input required type="text" minLength={6}
                  className="w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#111827]"
                  value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Min. 6 characters" />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <div className="flex gap-3">
                <button type="submit" disabled={saving}
                  className="rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1f2937] disabled:opacity-50">
                  {saving ? "Saving…" : "Set password"}
                </button>
                <button type="button" onClick={onClose}
                  className="rounded-xl border border-[#e5e7eb] px-5 py-2.5 text-sm font-medium text-[#374151] hover:bg-[#f3f4f6]">
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminRoles() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const [changingRole, setChangingRole] = useState(null);
  const [roleError, setRoleError] = useState(null);
  const [resetTarget, setResetTarget] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await client.get("/users", { params: { page, size: 20, sort: "createdAt,desc" } });
      const data = res.data?.data;
      setUsers(data?.content ?? []);
      setTotalPages(data?.totalPages ?? 0);
      setTotalElements(data?.totalElements ?? 0);
    } catch {
      setError("Failed to load users.");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const displayed = search
    ? users.filter((u) =>
        u.email?.toLowerCase().includes(search.toLowerCase()) ||
        u.fullName?.toLowerCase().includes(search.toLowerCase()))
    : users;

  async function handleRoleChange(userId, newRole) {
    setRoleError(null);
    setChangingRole(userId);
    try {
      const res = await client.put(`/users/${userId}/role`, { role: newRole });
      const updated = res.data?.data;
      setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
    } catch (err) {
      setRoleError(err.response?.data?.message || "Failed to change role.");
    } finally {
      setChangingRole(null);
    }
  }

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Roles</h1>
          {!loading && <p className="text-sm text-[#9ca3af] mt-0.5">{totalElements} users</p>}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setSearch(searchInput.trim()); }}
          className="flex items-center gap-2">
          <input type="text" value={searchInput}
            onChange={(e) => { setSearchInput(e.target.value); if (!e.target.value) setSearch(""); }}
            placeholder="Search email or name…"
            className="rounded-xl border border-[#e5e7eb] bg-white px-4 py-2 text-sm text-[#111827] outline-none focus:border-[#111827] w-56" />
          <button type="submit"
            className="rounded-xl bg-[#111827] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1f2937]">
            Search
          </button>
        </form>
      </div>

      {roleError && (
        <div className="mb-4 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span>{roleError}</span>
          <button type="button" onClick={() => setRoleError(null)}><i className="fa-solid fa-xmark" /></button>
        </div>
      )}

      {loading ? (
        <p className="text-[#9ca3af] text-sm">Loading…</p>
      ) : error ? (
        <p className="text-red-500 text-sm">{error}</p>
      ) : displayed.length === 0 ? (
        <p className="text-[#9ca3af] text-sm">{search ? "No users match your search." : "No users found."}</p>
      ) : (
        <div className="rounded-2xl border border-[#e5e7eb] bg-white overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e5e7eb] text-[#9ca3af] text-xs uppercase tracking-wide">
                <th className="px-5 py-3 text-left font-medium">User</th>
                <th className="px-5 py-3 text-left font-medium">Login via</th>
                <th className="px-5 py-3 text-left font-medium">Joined</th>
                <th className="px-5 py-3 text-left font-medium">Role</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayed.map((u) => (
                <tr key={u.id} className="border-b border-[#f3f4f6] last:border-0 hover:bg-[#f9fafb]">
                  <td className="px-5 py-3">
                    <p className="font-medium text-[#111827]">{u.fullName || <span className="text-[#d1d5db]">—</span>}</p>
                    <p className="text-xs text-[#9ca3af]">{u.email}</p>
                  </td>
                  <td className="px-5 py-3">
                    {u.provider ? (
                      <span className="rounded-full bg-blue-100 text-blue-700 px-2.5 py-1 text-[11px] font-semibold capitalize">{u.provider}</span>
                    ) : (
                      <span className="text-[#9ca3af] text-xs">Password</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-[#6b7280] whitespace-nowrap">{formatDate(u.createdAt)}</td>
                  <td className="px-5 py-3">
                    <select value={u.role} disabled={changingRole === u.id}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      className="rounded-lg border border-[#e5e7eb] bg-white px-2 py-1.5 text-xs text-[#374151] outline-none focus:border-[#111827] disabled:opacity-50">
                      {ROLE_OPTIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-right">
                    {!u.provider && (
                      <button type="button" onClick={() => setResetTarget(u)}
                        className="text-xs text-[#374151] hover:text-[#111827] font-medium">
                        Reset password
                      </button>
                    )}
                    {u.provider && (
                      <span className="text-xs text-[#d1d5db]">Social login</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && !search && (
        <div className="mt-5 flex items-center gap-2">
          <button type="button" disabled={page === 0} onClick={() => setPage((p) => p - 1)}
            className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-sm text-[#374151] disabled:opacity-40 hover:bg-[#f3f4f6]">← Prev</button>
          <span className="text-sm text-[#6b7280]">Page {page + 1} of {totalPages}</span>
          <button type="button" disabled={page >= totalPages - 1} onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-sm text-[#374151] disabled:opacity-40 hover:bg-[#f3f4f6]">Next →</button>
        </div>
      )}

      {resetTarget && (
        <ResetPasswordModal user={resetTarget} onClose={() => setResetTarget(null)} />
      )}
    </div>
  );
}
