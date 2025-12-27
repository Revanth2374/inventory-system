"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import PageWrapper from "@/components/PageWrapper";
import { uploadCSV } from "@/services/api";
import { motion } from "framer-motion";
import { UploadCloud, FileText, CheckCircle } from "lucide-react";

export default function UploadInventoryPage() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    if (!file) {
      setError("Please select a CSV file");
      return;
    }

    setMessage("");
    setError("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      await uploadCSV(formData);
      setMessage("Inventory uploaded successfully");
      setFile(null);
    } catch {
      setError("Upload failed. Please check the CSV format.");
    }
  };

  return (
    <ProtectedRoute>
      <PageWrapper>
        <div className="min-h-[80vh] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-xl"
          >
            {/* HEADER */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center p-4 rounded-3xl bg-indigo-600 text-white mb-4">
                <UploadCloud size={32} />
              </div>

              <h1 className="text-3xl font-extrabold text-gray-900">
                Upload Inventory CSV
              </h1>

              <p className="text-gray-600 mt-2">
                Bulk upload inventory items using a CSV file
              </p>
            </div>

            {/* CARD */}
            <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
              {/* FILE PICKER */}
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl p-6 cursor-pointer hover:border-indigo-500 transition">
                <FileText className="text-gray-400 mb-2" size={36} />
                <p className="text-gray-600 font-medium">
                  {file ? file.name : "Click to choose CSV file"}
                </p>
                <input
                  type="file"
                  accept=".csv"
                  onChange={(e) =>
                    setFile(e.target.files[0])
                  }
                  className="hidden"
                />
              </label>

              {/* ACTION BUTTON */}
              <button
                onClick={submit}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600
                text-white py-3 rounded-xl font-semibold hover:scale-[1.02] transition"
              >
                Upload Inventory
              </button>

              {/* SUCCESS */}
              {message && (
                <div className="flex items-center justify-center gap-2 text-green-600 font-medium">
                  <CheckCircle size={20} />
                  {message}
                </div>
              )}

              {/* ERROR */}
              {error && (
                <p className="text-red-600 font-medium text-center">
                  {error}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </PageWrapper>
    </ProtectedRoute>
  );
}