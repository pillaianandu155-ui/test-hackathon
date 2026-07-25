"use client";

import CountUp from "react-countup";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

type Props = {
  title: string;
  value: number;
  suffix?: string;
  icon: React.ReactNode;
  trend: string;
  positive: boolean;
};

export default function StatCard({
  title,
  value,
  suffix = "",
  icon,
  trend,
  positive,
}: Props) {
  return (
    <div className="group rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <div className="flex items-center justify-between">

        <div className="rounded-2xl bg-cyan-100 p-3">
          {icon}
        </div>

        <div
          className={`flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold ${
            positive
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={16} />
          ) : (
            <ArrowDownRight size={16} />
          )}

          {trend}
        </div>

      </div>

      <p className="mt-6 text-slate-500">
        {title}
      </p>

      <h1 className="mt-2 text-5xl font-bold text-slate-800">

        <CountUp
          end={value}
          duration={2}
        />

        {suffix}

      </h1>

    </div>
  );
}