"use client";

export default function DarkToggle() {
  return (
    <button
      onClick={() => document.documentElement.classList.toggle("dark")}
      className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded text-sm"
    >
      🌙 Dark Mode
    </button>
  );
}