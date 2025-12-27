"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import PageWrapper from "@/components/PageWrapper";
import { getLowStock } from "@/services/api";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle } from "lucide-react";

export default function LowStockPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLowStock()
      .then((res) => {
        setItems(res.data.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <ProtectedRoute>
      <PageWrapper>
        <div className="min-h-[80vh] flex flex-col justify-center">
          {/* PAGE TITLE */}
          <h1 className="text-3xl font-extrabold text-gray-900 mb-10 text-center">
  Low Stock
</h1>


          {/* LOADING */}
          {loading ? (
            <p className="text-gray-500 text-center">
              Loading...
            </p>
          ) : items.length === 0 ? (
            /* EMPTY STATE */
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center text-center bg-white rounded-3xl shadow-xl p-12 max-w-xl mx-auto"
            >
              <div className="p-4 rounded-full bg-green-100 text-green-600 mb-4">
                <CheckCircle size={36} />
              </div>

              <h2 className="text-2xl font-bold text-gray-900">
                All Stock Levels Are Healthy
              </h2>

              <p className="text-gray-600 mt-2">
                No items are below their reorder level right now.
              </p>
            </motion.div>
          ) : (
            /* TABLE */
            <div className="bg-white rounded-2xl shadow overflow-hidden max-w-4xl">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-4 text-left">SKU</th>
                    <th className="p-4 text-left">Name</th>
                    <th className="p-4 text-left">Quantity</th>
                    <th className="p-4 text-left">Reorder Level</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item._id} className="border-t">
                      <td className="p-4">{item.skuId}</td>
                      <td className="p-4">{item.name}</td>
                      <td className="p-4 font-semibold text-orange-600">
                        {item.quantity}
                      </td>
                      <td className="p-4">
                        {item.reorderLevel}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </PageWrapper>
    </ProtectedRoute>
  );
}