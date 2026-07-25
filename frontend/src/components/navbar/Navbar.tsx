"use client";

import { Bell, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/70 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="ml-12 min-w-0 lg:ml-0">
          <h1 className="truncate text-base font-bold text-slate-800 sm:text-xl">
            Ocean Intelligence Dashboard
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <Bell className="cursor-pointer text-slate-700" size={22} />
          <UserCircle size={32} className="cursor-pointer text-slate-700" />
        </div>
      </div>
    </header>
  );
}