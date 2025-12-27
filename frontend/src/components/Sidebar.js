"use client";

import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Boxes,
  PlusCircle,
  Upload,
  ShoppingCart,
  Archive,
  AlertTriangle,
  BarChart3,
  LogOut,
} from "lucide-react";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const [isAdminUser, setIsAdminUser] = useState(false);

  useEffect(() => {
    setIsAdminUser(localStorage.getItem("role") === "admin");
  }, []);

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-indigo-600 to-purple-700 text-white px-6 py-8 flex flex-col">
      {/* LOGO */}
      <div className="mb-10">
  <h1 className="text-3xl font-extrabold tracking-tight">
    INSYD
  </h1>

  <p className="text-sm text-white/70 mt-1">
    Management System
  </p>

  {/* Divider */}
  <div className="mt-5 h-px bg-white/73 rounded-full" />
</div>

      {/* NAV */}
      <nav className="flex-1 space-y-6">
        {/* MAIN */}
        <NavItem
          icon={<LayoutDashboard size={18} />}
          href="/"
          text="Dashboard"
          active={pathname === "/"}
        />

        <Section title="Inventory">
          <NavItem
            icon={<Boxes size={18} />}
            href="/inventory"
            text="View Inventory"
            active={pathname.startsWith("/inventory")}
          />

          {isAdminUser && (
            <>
              <NavItem
                icon={<PlusCircle size={18} />}
                href="/inventory/add"
                text="Add Item"
                active={pathname === "/inventory/add"}
              />
              <NavItem
                icon={<Upload size={18} />}
                href="/inventory/upload"
                text="Upload CSV"
                active={pathname === "/inventory/upload"}
              />
            </>
          )}
        </Section>

        <Section title="Operations">
          <NavItem
            icon={<ShoppingCart size={18} />}
            href="/sales"
            text="Sales"
            active={pathname === "/sales"}
          />
        </Section>

        <Section title="Analytics">
          <NavItem
            icon={<Archive size={18} />}
            href="/analytics/dead-stock"
            text="Dead Stock"
            active={pathname.includes("dead-stock")}
          />
          <NavItem
            icon={<AlertTriangle size={18} />}
            href="/analytics/low-stock"
            text="Low Stock"
            active={pathname.includes("low-stock")}
          />
          <NavItem
            icon={<BarChart3 size={18} />}
            href="/analytics/charts"
            text="Charts"
            active={pathname.includes("charts")}
          />
        </Section>
      </nav>

      {/* LOGOUT */}
      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/login";
        }}
        className="mt-8 flex items-center gap-3 text-white/80 hover:text-white transition"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}

/* 🔹 NAV ITEM */
function NavItem({ icon, href, text, active }) {
  return (
    <a
      href={href}
      className={`flex items-center gap-3 px-4 py-2 rounded-xl transition
        ${
          active
            ? "bg-white/20 font-semibold"
            : "hover:bg-white/10"
        }`}
    >
      {icon}
      <span>{text}</span>
    </a>
  );
}

/* 🔹 SECTION */
function Section({ title, children }) {
  return (
    <div className="space-y-2">
      <p className="text-xs uppercase tracking-wider text-white/60 px-4">
        {title}
      </p>
      {children}
    </div>
  );
}