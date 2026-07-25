"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

import { oceanTemperature } from "@/data/chartData";

export default function TemperatureChart() {
  return (
    <div className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl p-6 shadow-lg">
      <h2 className="mb-6 text-xl font-bold text-slate-800">
        🌊 Ocean Temperature Trend
      </h2>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={oceanTemperature}>
            <defs>
              <linearGradient
                id="colorTemp"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#0EA5E9"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="#0EA5E9"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="temp"
              stroke="#0284C7"
              strokeWidth={3}
              fill="url(#colorTemp)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}