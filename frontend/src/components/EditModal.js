"use client";

import { useState } from "react";

export default function EditModal({ item, onSave, onClose }) {
  const [quantity, setQuantity] = useState(item.quantity);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-80">
        <h2 className="text-lg font-bold mb-4">
          Edit Inventory Item
        </h2>

        <label className="block text-sm text-gray-600 mb-2">
          Quantity
        </label>

        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full border rounded-lg p-2"
        />

        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose}>
            Cancel
          </button>

          <button
            onClick={() => onSave(quantity)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}