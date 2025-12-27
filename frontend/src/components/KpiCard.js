"use client";

export default function KpiCard({ title, value, subtitle }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition">
      <h3 className="text-sm font-medium text-gray-500">
        {title}
      </h3>

      <p className="text-3xl font-bold text-gray-900 mt-2">
        {value}
      </p>

      {subtitle && (
        <p className="text-xs text-gray-400 mt-1">
          {subtitle}
        </p>
      )}
    </div>
  );
}