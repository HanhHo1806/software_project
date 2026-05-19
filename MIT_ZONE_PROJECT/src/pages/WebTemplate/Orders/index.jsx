import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import client from "../../../api/client";

const STATUS_COLORS = {
  PENDING: "bg-yellow-400/15 text-yellow-300",
  CONFIRMED: "bg-blue-400/15 text-blue-300",
  SHIPPED: "bg-purple-400/15 text-purple-300",
  DELIVERED: "bg-green-400/15 text-green-300",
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

export default function OrdersPage() {
  const navigate = useNavigate();
  const { token } = useSelector((s) => s.auth);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cancelling, setCancelling] = useState(null);
  const [cancelError, setCancelError] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate("/login", { state: { from: { pathname: "/orders" } }, replace: true });
      return;
    }
    (async () => {
      try {
        const res = await client.get("/orders", { params: { size: 50, sort: "createdAt,desc" } });
        setOrders(res.data?.data?.content || []);
      } catch {
        setError("Could not load your orders. Please try again.");
      } finally {
        setLoading(false);
      }
    })();
  }, [token, navigate]);

  async function handleCancel(orderId) {
    setCancelError(null);
    setCancelling(orderId);
    try {
      const res = await client.put(`/orders/${orderId}/cancel`);
      const updated = res.data?.data;
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    } catch (e) {
      setCancelError(e.response?.data?.message || "Could not cancel order");
    } finally {
      setCancelling(null);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101010]">
        <p className="text-white/60">Loading your orders…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101010] pt-20 pb-16">
      <div className="mx-auto max-w-[900px] px-4">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">My Orders</h1>
          <Link to="/" className="text-sm text-yellow-400/90 no-underline hover:underline">
            ← Back to store
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {cancelError && (
          <div className="mb-4 flex items-center justify-between rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            <span>{cancelError}</span>
            <button
              type="button"
              onClick={() => setCancelError(null)}
              className="ml-3 text-red-400/70 hover:text-red-300"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
        )}

        {!loading && orders.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-12 text-center">
            <i className="fa-solid fa-box-open text-4xl text-white/20 mb-4 block" />
            <p className="text-white/60 mb-2">You haven't placed any orders yet.</p>
            <Link
              to="/"
              className="mt-4 inline-block rounded-xl bg-yellow-400 px-6 py-2.5 font-bold text-black no-underline hover:bg-yellow-300"
            >
              Browse products
            </Link>
          </div>
        )}

        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-white/10 bg-[#1a1a1a] overflow-hidden"
            >
              {/* Order header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
                <div>
                  <p className="text-xs text-white/40 mb-1">{formatDate(order.createdAt)}</p>
                  <p className="font-mono text-sm font-semibold text-white">{order.orderNumber}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                      STATUS_COLORS[order.status] || "bg-white/10 text-white/60"
                    }`}
                  >
                    {order.status}
                  </span>
                  <span className="text-sm font-bold text-white">
                    {formatPrice(order.totalAmount)}đ
                  </span>
                </div>
              </div>

              {/* Order items */}
              <div className="px-5 py-4 space-y-3">
                {(order.items || []).map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm text-white">{item.productName}</p>
                      {item.variantLabel && (
                        <p className="text-xs text-white/40">{item.variantLabel}</p>
                      )}
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-xs text-white/50">×{item.quantity}</p>
                      <p className="text-sm font-medium text-white">
                        {formatPrice(item.subtotal)}đ
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Shipping info + cancel */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/20 px-5 py-3">
                <div className="min-w-0">
                  <p className="text-[11px] text-white/30 uppercase tracking-wide mb-0.5">
                    Delivery to
                  </p>
                  <p className="truncate text-xs text-white/60">{order.shippingAddress}</p>
                </div>
                {(order.status === "PENDING" || order.status === "CONFIRMED") && (
                  <button
                    type="button"
                    disabled={cancelling === order.id}
                    onClick={() => handleCancel(order.id)}
                    className="shrink-0 rounded-lg border border-red-500/40 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/10 disabled:opacity-50"
                  >
                    {cancelling === order.id ? "Cancelling…" : "Cancel order"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
