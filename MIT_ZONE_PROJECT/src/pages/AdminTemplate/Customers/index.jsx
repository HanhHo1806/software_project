import React, { useEffect, useState, useCallback } from "react";
import client from "../../../api/client";

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const ROLE_BADGE = {
  CUSTOMER: "bg-blue-100 text-blue-700",
  ADMIN: "bg-purple-100 text-purple-700",
};

export default function AdminCustomers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await client.get("/users", {
        params: { page, size: 20, sort: "createdAt,desc" },
      });
      const data = res.data?.data;
      setUsers(data?.content ?? []);
      setTotalPages(data?.totalPages ?? 0);
      setTotalElements(data?.totalElements ?? 0);
    } catch {
      setError("Failed to load customers.");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const displayed = search
    ? users.filter(
        (u) =>
          u.email?.toLowerCase().includes(search.toLowerCase()) ||
          u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
          u.phoneNumber?.includes(search)
      )
    : users;

  function handleSearch(e) {
    e.preventDefault();
    setSearch(searchInput.trim());
  }

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Customers</h1>
          {!loading && (
            <p className="text-sm text-[#9ca3af] mt-0.5">{totalElements} total users</p>
          )}
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex items-center gap-2">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              if (!e.target.value) setSearch("");
            }}
            placeholder="Search name, email, phone…"
            className="rounded-xl border border-[#e5e7eb] bg-white px-4 py-2 text-sm text-[#111827] outline-none focus:border-[#111827] w-60"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#111827] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1f2937]"
          >
            Search
          </button>
        </form>
      </div>

      {loading ? (
        <p className="text-[#9ca3af] text-sm">Loading…</p>
      ) : error ? (
        <p className="text-red-500 text-sm">{error}</p>
      ) : displayed.length === 0 ? (
        <p className="text-[#9ca3af] text-sm">
          {search ? "No users match your search." : "No users found."}
        </p>
      ) : (
        <div className="rounded-2xl border border-[#e5e7eb] bg-white overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e5e7eb] text-[#9ca3af] text-xs uppercase tracking-wide">
                <th className="px-5 py-3 text-left font-medium">ID</th>
                <th className="px-5 py-3 text-left font-medium">Name</th>
                <th className="px-5 py-3 text-left font-medium">Email</th>
                <th className="px-5 py-3 text-left font-medium">Phone</th>
                <th className="px-5 py-3 text-left font-medium">Role</th>
                <th className="px-5 py-3 text-left font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {displayed.map((u) => (
                <tr
                  key={u.id}
                  className="border-b border-[#f3f4f6] last:border-0 hover:bg-[#f9fafb]"
                >
                  <td className="px-5 py-3 text-[#9ca3af] font-mono text-xs">#{u.id}</td>
                  <td className="px-5 py-3 font-medium text-[#111827]">
                    {u.fullName || <span className="text-[#d1d5db]">—</span>}
                  </td>
                  <td className="px-5 py-3 text-[#374151]">{u.email}</td>
                  <td className="px-5 py-3 text-[#6b7280]">
                    {u.phoneNumber || <span className="text-[#d1d5db]">—</span>}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        ROLE_BADGE[u.role] || "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-[#6b7280] whitespace-nowrap">
                    {formatDate(u.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && !search && (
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
    </div>
  );
}
