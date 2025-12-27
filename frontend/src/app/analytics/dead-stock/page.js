"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import PageWrapper from "@/components/PageWrapper";
import { getDeadStock } from "@/services/api";
import { motion } from "framer-motion";
import { Archive, AlertCircle } from "lucide-react";

export default function DeadStockPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDeadStock()
      .then((res) => {
        setItems(res.data.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <ProtectedRoute>
      <PageWrapper>
        <div className="min-h-[80vh] flex flex-col items-center justify-center">
          {/* HEADER */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 mb-3">
              <div className="p-3 rounded-2xl bg-red-100 text-red-600">
                <Archive size={28} />
              </div>
              <h1 className="text-3xl font-extrabold text-gray-900">
                Dead Stock
              </h1>
            </div>

            <p className="text-gray-600 max-w-xl">
              Items that have inventory but have not recorded any sales.
            </p>
          </div>

          {/* LOADING */}
          {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : items.length === 0 ? (
            /* EMPTY STATE */
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl shadow-xl p-12 text-center max-w-xl"
            >
              <div className="p-4 rounded-full bg-green-100 text-green-600 inline-block mb-4">
                <AlertCircle size={36} />
              </div>

              <p className="text-gray-600 max-w-xl">
  Items that have not recorded any sales in the last 60 days.
</p>

              <p className="text-gray-600 mt-2">
                All inventory items have recorded sales.
              </p>
            </motion.div>
          ) : (
            /* TABLE */
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden w-full max-w-4xl"
            >
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-4 text-left">SKU</th>
                    <th className="p-4 text-left">Name</th>
                    <th className="p-4 text-left">Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item._id} className="border-t">
                      <td className="p-4 font-medium">
                        {item.skuId}
                      </td>
                      <td className="p-4">{item.name}</td>
                      <td className="p-4 font-bold text-red-600">
                        {item.quantity}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </div>
      </PageWrapper>
    </ProtectedRoute>
  );
}