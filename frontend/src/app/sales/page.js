"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import PageWrapper from "@/components/PageWrapper";
import { recordSale, getSalesHistory } from "@/services/api";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

export default function SalesPage() {
  const [skuId, setSkuId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  // Load sales history
  const loadHistory = async () => {
    const res = await getSalesHistory();
    setHistory(res.data || []);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const submit = async () => {
    setMessage("");
    setError("");

    try {
      const res = await recordSale({
        skuId,
        quantitySold: Number(quantity),
      });

      setMessage(res.data.message);
      setSkuId("");
      setQuantity("");
      loadHistory(); // refresh history
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to record sale"
      );
    }
  };

  return (
    <ProtectedRoute>
      <PageWrapper>
        <div className="space-y-12 px-6 lg:px-12 pt-8">

          {/* ================= SALE FORM ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-lg mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-indigo-600 text-white">
                <ShoppingCart />
              </div>
              <h1 className="text-3xl font-extrabold text-gray-900">
                Record Sale
              </h1>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 space-y-5">
              <Input
                label="SKU ID"
                placeholder="SKU001"
                value={skuId}
                onChange={setSkuId}
              />

              <Input
                label="Quantity Sold"
                type="number"
                placeholder="5"
                value={quantity}
                onChange={setQuantity}
              />

              <button
                onClick={submit}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600
                text-white py-3 rounded-xl font-semibold hover:scale-[1.02]
                transition"
              >
                Submit Sale
              </button>

              {message && (
                <p className="text-green-600 font-medium text-center">
                  {message}
                </p>
              )}

              {error && (
                <p className="text-red-600 font-medium text-center">
                  {error}
                </p>
              )}
            </div>
          </motion.div>

          {/* ================= SALES HISTORY ================= */}
          {history.length > 0 && (
            <div className="bg-white rounded-3xl shadow-xl p-6 max-w-4xl mx-auto">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Recent Sales
              </h2>

              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-left">SKU</th>
                    <th className="p-3 text-left">Quantity</th>
                    <th className="p-3 text-left">Sold At</th>
                  </tr>
                </thead>

                <tbody>
                  {history.map((sale) => (
                    <tr key={sale._id} className="border-t">
                      <td className="p-3">{sale.skuId}</td>
                      <td className="p-3 font-semibold">
                        {sale.quantitySold}
                      </td>
                      <td className="p-3 text-gray-600">
                        {new Date(sale.soldAt).toLocaleString()}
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

/* 🔹 REUSABLE INPUT */
function Input({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-gray-300 px-4 py-3
        focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      />
    </div>
  );
}