"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";
import { motion } from "framer-motion";
import {
  Boxes,
  PackageCheck,
  AlertTriangle,
  Archive,
} from "lucide-react";
import {
  getInventory,
  getLowStock,
  getDeadStock,
} from "@/services/api";

export default function HomePage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function loadStats() {
      const [invRes, lowRes, deadRes] = await Promise.all([
        getInventory(),
        getLowStock(),
        getDeadStock(),
      ]);

      const inventory = invRes.data || [];
      const totalStock = inventory.reduce(
        (sum, i) => sum + i.quantity,
        0
      );

      setStats({
        totalSkus: inventory.length,
        totalStock,
        lowStock: lowRes.data.data.length,
        deadStock: deadRes.data.data.length,
      });
    }

    loadStats();
  }, []);

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="flex-1 p-10 space-y-10 bg-gradient-to-br from-slate-50 to-indigo-50">
          {/* HEADER / BRAND */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900">
                InsydInventory
              </h1>
              <p className="text-gray-500 mt-1">
                Smart Inventory Management Dashboard
              </p>
            </div>

            <div className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold shadow">
              Admin Panel
            </div>
          </div>

          {/* KPI CARDS */}
          {!stats ? (
            <p className="text-gray-500">
              Loading dashboard...
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <KpiCard
                title="Total SKUs"
                value={stats.totalSkus}
                icon={<Boxes />}
                gradient="from-indigo-500 to-indigo-700"
              />

              <KpiCard
                title="Total Stock"
                value={stats.totalStock}
                icon={<PackageCheck />}
                gradient="from-emerald-500 to-emerald-700"
              />

              <KpiCard
                title="Low Stock"
                value={stats.lowStock}
                icon={<AlertTriangle />}
                gradient="from-yellow-400 to-orange-500"
              />

              <KpiCard
                title="Dead Stock"
                value={stats.deadStock}
                icon={<Archive />}
                gradient="from-rose-500 to-red-600"
              />
            </div>
          )}

          {/* FOOTER NOTE */}
          <div className="text-sm text-gray-400">
            Last updated just now • Inventory analytics powered by real-time data
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

/* 🔹 KPI CARD COMPONENT */
function KpiCard({ title, value, icon, gradient }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`rounded-3xl p-6 text-white shadow-xl bg-gradient-to-br ${gradient}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-wide opacity-80">
            {title}
          </p>
          <p className="text-4xl font-extrabold mt-2">
            {value}
          </p>
        </div>

        <div className="p-3 rounded-2xl bg-white/20">
          {icon}
        </div>
      </div>
    </motion.div>
  );
}