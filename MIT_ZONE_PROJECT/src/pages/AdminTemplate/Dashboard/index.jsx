import React, { useEffect, useState } from "react";
import client from "../../../api/client";

const StatCard = ({ icon, label, value, color }) => (
  <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 flex items-center gap-5">
    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl ${color}`}>
      <i className={icon} />
    </div>
    <div>
      <p className="text-xs text-white/40 uppercase tracking-wide mb-1">{label}</p>
      <p className="text-3xl font-bold text-white">
        {value === null ? <span className="text-white/30 text-xl">—</span> : value}
      </p>
    </div>
  </div>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: null, categories: null, orders: null, customers: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [prodRes, catRes, orderRes, userRes] = await Promise.allSettled([
          client.get("/products/admin/all", { params: { size: 1 } }),
          client.get("/categories"),
          client.get("/orders/admin", { params: { size: 1 } }),
          client.get("/users", { params: { size: 1 } }),
        ]);

        setStats({
          products:
            prodRes.status === "fulfilled"
              ? prodRes.value.data?.data?.totalElements ?? null
              : null,
          categories:
            catRes.status === "fulfilled"
              ? (catRes.value.data?.data ?? []).length
              : null,
          orders:
            orderRes.status === "fulfilled"
              ? orderRes.value.data?.data?.totalElements ?? null
              : null,
          customers:
            userRes.status === "fulfilled"
              ? userRes.value.data?.data?.totalElements ?? null
              : null,
        });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="p-6 md:p-10">
      <h1 className="text-2xl font-bold text-white mb-8">Dashboard</h1>

      {loading ? (
        <p className="text-white/40 text-sm">Loading stats…</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            icon="fa-solid fa-box"
            label="Total Products"
            value={stats.products}
            color="bg-blue-500/15 text-blue-400"
          />
          <StatCard
            icon="fa-solid fa-folder-open"
            label="Categories"
            value={stats.categories}
            color="bg-yellow-500/15 text-yellow-400"
          />
          <StatCard
            icon="fa-solid fa-receipt"
            label="Total Orders"
            value={stats.orders}
            color="bg-green-500/15 text-green-400"
          />
          <StatCard
            icon="fa-solid fa-users"
            label="Total Customers"
            value={stats.customers}
            color="bg-purple-500/15 text-purple-400"
          />
        </div>
      )}
    </div>
  );
}
