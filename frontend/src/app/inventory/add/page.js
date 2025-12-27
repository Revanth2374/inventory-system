"use client";

import { useState } from "react";
import PageWrapper from "@/components/PageWrapper";
import { createInventory } from "@/services/api";
import { PlusCircle } from "lucide-react";

export default function AddInventoryPage() {
  const [form, setForm] = useState({
    skuId: "",
    name: "",
    quantity: "",
    reorderLevel: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    setMessage("");
    setError("");

    try {
      await createInventory({
        ...form,
        quantity: Number(form.quantity),
        reorderLevel: Number(form.reorderLevel),
      });

      setMessage("Item added successfully");
      setForm({ skuId: "", name: "", quantity: "", reorderLevel: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add item");
    }
  };

  return (
    <PageWrapper>
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-2 mb-6">
          <PlusCircle className="text-indigo-600" />
          Add Inventory Item
        </h1>

        <div className="bg-white rounded-3xl shadow-xl p-8 space-y-5">
          {[
            { label: "SKU ID", key: "skuId", placeholder: "SKU001" },
            { label: "Item Name", key: "name", placeholder: "Mouse" },
            { label: "Quantity", key: "quantity", type: "number" },
            { label: "Reorder Level", key: "reorderLevel", type: "number" },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {f.label}
              </label>
              <input
                type={f.type || "text"}
                value={form[f.key]}
                placeholder={f.placeholder}
                onChange={(e) =>
                  setForm({ ...form, [f.key]: e.target.value })
                }
                className="w-full rounded-xl border border-gray-300 px-4 py-3
                text-gray-900 focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          ))}

          <button
            onClick={submit}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600
            text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            Add Item
          </button>

          {message && (
            <div className="bg-green-50 border border-green-200 text-green-700
            px-4 py-3 rounded-xl text-center">
              {message}
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700
            px-4 py-3 rounded-xl text-center">
              {error}
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
