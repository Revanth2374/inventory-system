"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import PageWrapper from "@/components/PageWrapper";
import {
  getInventory,
  deleteInventory,
  updateInventory,
} from "@/services/api";
import EditModal from "@/components/EditModal";
import DeleteConfirmModal from "@/components/DeleteConfirmModal";
import { motion } from "framer-motion";
import { Boxes, PlusCircle, Upload } from "lucide-react";

export default function InventoryPage() {
  const [items, setItems] = useState([]);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [isAdminUser, setIsAdminUser] = useState(false);

  // ✅ CLIENT-SAFE ROLE CHECK
  useEffect(() => {
    loadInventory();
    setIsAdminUser(localStorage.getItem("role") === "admin");
  }, []);

  const loadInventory = async () => {
    const res = await getInventory();
    setItems(res.data || []);
  };

  const handleDelete = async () => {
    await deleteInventory(deleteItem._id);
    setDeleteItem(null);
    loadInventory();
  };

  const handleEditSave = async (qty) => {
    await updateInventory(editItem._id, {
      quantity: Number(qty),
    });
    setEditItem(null);
    loadInventory();
  };

  return (
    <ProtectedRoute>
      <PageWrapper>
        <div className="space-y-10 px-6 lg:px-12 pt-8">

          {/* ================= HEADER ================= */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow">
                  <Boxes size={26} />
                </div>
                <h1 className="text-3xl font-extrabold text-gray-900">
                  Inventory
                </h1>
              </div>
              <p className="text-gray-600 mt-2">
                Track stock levels, reorder points, and item history
              </p>
            </div>

            {/* ADMIN ACTIONS */}
            {isAdminUser && (
              <div className="flex gap-3">
                <a
                  href="/inventory/add"
                  className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:scale-105 transition"
                >
                  <PlusCircle size={18} />
                  Add Item
                </a>

                <a
                  href="/inventory/upload"
                  className="flex items-center gap-2 bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-semibold hover:scale-105 transition"
                >
                  <Upload size={18} />
                  Upload CSV
                </a>
              </div>
            )}
          </div>

          {/* ================= TABLE ================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="p-5 text-left">SKU</th>
                    <th className="p-5 text-left">Name</th>
                    <th className="p-5 text-left">Quantity</th>
                    <th className="p-5 text-left">Reorder Level</th>
                    <th className="p-5 text-left">Date Added</th>
                    {isAdminUser && (
                      <th className="p-5 text-left">Actions</th>
                    )}
                  </tr>
                </thead>

                <tbody>
                  {items.map((item) => {
                    const isLow =
                      item.quantity <= item.reorderLevel &&
                      item.reorderLevel > 0;

                    const isDead =
                      item.quantity > 0 &&
                      item.lastSoldAt === null;

                    return (
                      <tr
                        key={item._id}
                        className="border-t hover:bg-gray-50 transition"
                      >
                        <td className="p-5 font-medium">
                          {item.skuId}
                        </td>

                        <td className="p-5">
                          {item.name}
                        </td>

                        <td
                          className={`p-5 font-bold ${
                            isDead
                              ? "text-red-600"
                              : isLow
                              ? "text-orange-500"
                              : "text-green-600"
                          }`}
                        >
                          {item.quantity}
                        </td>

                        <td className="p-5">
                          {item.reorderLevel}
                        </td>

                        <td className="p-5 text-gray-600">
                          {item.createdAt
                            ? new Date(
                                item.createdAt
                              ).toLocaleDateString()
                            : "-"}
                        </td>

                        {isAdminUser && (
                          <td className="p-5 space-x-4">
                            <button
                              onClick={() => setEditItem(item)}
                              className="text-indigo-600 font-medium hover:underline"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() =>
                                setDeleteItem(item)
                              }
                              className="text-red-600 font-medium hover:underline"
                            >
                              Delete
                            </button>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* ================= MODALS ================= */}
          {editItem && (
            <EditModal
              item={editItem}
              onClose={() => setEditItem(null)}
              onSave={handleEditSave}
            />
          )}

          {deleteItem && (
            <DeleteConfirmModal
              open={true}
              onClose={() => setDeleteItem(null)}
              onConfirm={handleDelete}
            />
          )}
        </div>
      </PageWrapper>
    </ProtectedRoute>
  );
}
