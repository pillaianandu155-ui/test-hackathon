"use client";

import Link from "next/link";
import { useState } from "react";
import {
  LayoutDashboard,
  Waves,
  Fish,
  Leaf,
  CloudSun,
  Bot,
  FileText,
  Settings,
  Menu,
  X,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Ocean", icon: Waves, href: "/ocean" },
  { name: "Fisheries", icon: Fish, href: "/fisheries" },
  { name: "Biodiversity", icon: Leaf, href: "/biodiversity" },
  { name: "Weather", icon: CloudSun, href: "/weather" },
  { name: "AI", icon: Bot, href: "/ai" },
  { name: "Reports", icon: FileText, href: "/reports" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 left-4 z-50 rounded-lg bg-[#06283D] p-2 text-white lg:hidden"
      >
        <Menu size={24} />
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar — always fixed, so it never scrolls with page content */}
      <aside
        className={`
          fixed top-0 left-0 z-50 flex h-screen w-72 flex-col
          overflow-y-auto
          bg-[#06283D] text-white
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <div className="flex items-center justify-between border-b border-slate-700 p-6">
          <div>
            <h1 className="text-2xl font-bold">🌊 Mahasamudra</h1>
            <p className="text-sm text-slate-300">
              Ocean Intelligence
            </p>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setOpen(false)}
          >
            <X />
          </button>
        </div>

        <nav className="flex-1 space-y-2 p-4">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-[#0F4C81]"
            >
              <item.icon size={20} />
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}