import React, { useEffect, useState, useCallback } from "react";
import client from "../../../api/client";

const STATUS_OPTIONS = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];

const STATUS_COLORS = {
  PENDING: "bg-yellow-400/15 text-yellow-400",
  CONFIRMED: "bg-blue-400/15 text-blue-400",
  SHIPPED: "bg-purple-400/15 text-purple-400",
  DELIVERED: "bg-green-400/15 text-green-400",
  CANCELLED: "bg-red-400/15 text-red-400",
};

const formatPrice = (n) =>
  new Intl.NumberFormat("vi-VN").format(Math.floor(Number(n || 0)));

const formatDate = (iso) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filterStatus, setFilterStatus] = useState("");
  const [updating, setUpdating] = useState(null);
  const [updateError, setUpdateError] = useState(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { page, size: 20, sort: "createdAt,desc" };
      if (filterStatus) params.status = filterStatus;
      const res = await client.get("/orders/admin", { params });
      const data = res.data?.data;
      setOrders(data?.content ?? []);
      setTotalPages(data?.totalPages ?? 0);
    } catch {
      setError("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  }, [page, filterStatus]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const displayed = orders;

  async function handleStatusChange(orderId, newStatus) {
    setUpdateError(null);
    setUpdating(orderId);
    try {
      const res = await client.put(`/orders/${orderId}/status`, null, {
        params: { status: newStatus },
      });
      const updated = res.data?.data;
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    } catch (e) {
      setUpdateError(e.response?.data?.message || "Failed to update status.");
    } finally {
      setUpdating(null);
    }
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-2xl font-bold text-[#111827] mb-6">Orders</h1>

      {/* Filter */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="text-sm text-[#6b7280]">Filter:</span>
        <button
          type="button"
          onClick={() => { setFilterStatus(""); setPage(0); }}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition ${
            filterStatus === ""
              ? "bg-[#111827] text-white border-[#111827]"
              : "bg-white text-[#374151] border-[#e5e7eb] hover:bg-[#f3f4f6]"
          }`}
        >
          All
        </button>
        {STATUS_OPTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => { setFilterStatus(s); setPage(0); }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition ${
              filterStatus === s
                ? "bg-[#111827] text-white border-[#111827]"
                : "bg-white text-[#374151] border-[#e5e7eb] hover:bg-[#f3f4f6]"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {updateError && (
        <div className="mb-4 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span>{updateError}</span>
          <button type="button" onClick={() => setUpdateError(null)}>
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
      )}

      {loading ? (
        <p className="text-[#9ca3af] text-sm">Loading…</p>
      ) : error ? (
        <p className="text-red-500 text-sm">{error}</p>
      ) : displayed.length === 0 ? (
        <p className="text-[#9ca3af] text-sm">No orders found.</p>
      ) : (
        <div className="rounded-2xl border border-[#e5e7eb] bg-white overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e5e7eb] text-[#9ca3af] text-xs uppercase tracking-wide">
                <th className="px-5 py-3 text-left font-medium">Order #</th>
                <th className="px-5 py-3 text-left font-medium">Date</th>
                <th className="px-5 py-3 text-left font-medium">Customer</th>
                <th className="px-5 py-3 text-left font-medium">Total</th>
                <th className="px-5 py-3 text-left font-medium">Status</th>
                <th className="px-5 py-3 text-left font-medium">Update Status</th>
              </tr>
            </thead>
            <tbody>
              {displayed.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-[#f3f4f6] last:border-0 hover:bg-[#f9fafb]"
                >
                  <td className="px-5 py-3 font-mono text-xs text-[#111827] font-semibold">
                    {order.orderNumber}
                  </td>
                  <td className="px-5 py-3 text-[#6b7280] whitespace-nowrap">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="px-5 py-3 text-[#374151]">
                    <div>{order.customerName || order.shippingAddress?.split(",")[0] || "—"}</div>
                    <div className="text-xs text-[#9ca3af]">{order.customerEmail}</div>
                    <div className="text-xs text-[#9ca3af]">{order.phoneNumber}</div>
                  </td>
                  <td className="px-5 py-3 font-semibold text-[#111827]">
                    {formatPrice(order.totalAmount)}đ
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                        STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <select
                      value={order.status}
                      disabled={updating === order.id}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className="rounded-lg border border-[#e5e7eb] bg-white px-2 py-1.5 text-xs text-[#374151] outline-none focus:border-[#111827] disabled:opacity-50"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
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
    </div>
  );
}
