"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import PageWrapper from "@/components/PageWrapper";
import { getInventory, getLowStock, getDeadStock } from "@/services/api";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";

// 🎨 Status colors
const COLORS = {
  healthy: "#22c55e", // green
  low: "#facc15",     // yellow
  dead: "#ef4444",    // red
};

export default function ChartsPage() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    async function loadData() {
      const [invRes, lowRes, deadRes] = await Promise.all([
        getInventory(),
        getLowStock(),
        getDeadStock(),
      ]);

      const lowSkus = new Set(
        lowRes.data.data.map((i) => i.skuId)
      );
      const deadSkus = new Set(
        deadRes.data.data.map((i) => i.skuId)
      );

      const formatted = invRes.data.map((item) => {
        let status = "healthy";
        if (deadSkus.has(item.skuId)) status = "dead";
        else if (lowSkus.has(item.skuId)) status = "low";

        return {
          name: item.name,
          quantity: item.quantity,
          status,
        };
      });

      setChartData(formatted);
    }

    loadData();
  }, []);

  return (
    <ProtectedRoute>
      <PageWrapper>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Inventory Stock Analysis
          </h1>

          {/* LEGEND */}
          <div className="flex gap-6 text-sm">
            <Legend color="bg-green-500" text="Healthy Stock" />
            <Legend color="bg-yellow-400" text="Low Stock" />
            <Legend color="bg-red-500" text="Dead Stock" />
          </div>

          {/* CHART */}
          <div className="bg-white rounded-2xl shadow p-6 h-[420px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" hide />
                <YAxis />
                <Tooltip
                  cursor={{ fill: "rgba(0,0,0,0.04)" }}
                  content={({ payload }) => {
                    if (!payload || !payload.length) return null;
                    const { name, quantity, status } = payload[0].payload;
                    return (
                      <div className="bg-white border rounded-lg px-3 py-2 shadow text-sm">
                        <p className="font-semibold">{name}</p>
                        <p>Quantity: {quantity}</p>
                        <p className="capitalize">
                          Status:{" "}
                          <span className="font-medium">
                            {status}
                          </span>
                        </p>
                      </div>
                    );
                  }}
                />

                <Bar
                  dataKey="quantity"
                  radius={[8, 8, 0, 0]}
                  animationDuration={1000}
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[entry.status]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </PageWrapper>
    </ProtectedRoute>
  );
}

/* 🔹 Legend Component */
function Legend({ color, text }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`w-3 h-3 rounded-full ${color}`} />
      <span className="text-gray-700">{text}</span>
    </div>
  );
}