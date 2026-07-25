"use client";

import { TypeAnimation } from "react-type-animation";
import { Sparkles, CheckCircle2 } from "lucide-react";

const recommendations = [
  "Ocean Health is Excellent",
  "Fishing conditions are favorable near the Arabian Sea",
  "No major pollution hotspots detected",
  "Cyclone activity is currently low",
];

export default function AIInsights() {
  return (
    <div className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl p-6 shadow-lg h-full">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          {/* <div className="rounded-xl bg-cyan-100 p-2">
            <Sparkles className="text-cyan-700" />
          </div> */}

          <div>
            <h2 className="text-xl font-bold">
              Mahasamudra AI
            </h2>

            <p className="text-sm text-green-600">
              ● AI Online
            </p>

          </div>

        </div>

      </div>

      <div className="mt-6 min-h-[52px] rounded-2xl bg-slate-900 p-4 font-mono text-sm text-green-400 break-words">

        <TypeAnimation
          sequence={[
            "Analyzing ocean conditions...",
            1200,
            "Analyzing fisheries data...",
            1200,
            "Generating AI recommendations...",
            1200,
            "Monitoring weather systems...",
            1200,
          ]}
          repeat={Infinity}
        />

      </div>

      <div className="mt-6 space-y-4">

        {recommendations.map((item) => (

          <div
            key={item}
            className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"
          >

            <CheckCircle2
              className="text-green-600 mt-0.5"
              size={20}
            />

            <span>{item}</span>

          </div>

        ))}

      </div>

      <div className="mt-6 rounded-2xl bg-cyan-50 p-4">

        <p className="text-sm text-slate-500">
          AI Confidence
        </p>

        <h1 className="text-3xl font-bold text-cyan-700">
          94%
        </h1>

      </div>

    </div>
  );
}