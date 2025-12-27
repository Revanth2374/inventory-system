"use client";
import { useEffect, useState } from "react";
import { getReorder } from "@/services/api";

export default function ReorderPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getReorder().then(res => {
      setItems(res.data.data);
    });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Reorder Suggestions</h2>

      {items.length === 0 ? (
        <p>No reorder needed 👍</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Name</th>
              <th>Current Stock</th>
              <th>Reorder Level</th>
              <th>Suggested Order Qty</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.skuId}>
                <td>{item.skuId}</td>
                <td>{item.name}</td>
                <td>{item.currentStock}</td>
                <td>{item.reorderLevel}</td>
                <td>{item.suggestedOrderQty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}