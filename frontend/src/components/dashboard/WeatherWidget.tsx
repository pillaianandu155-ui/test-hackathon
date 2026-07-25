"use client";

import {
  Sun,
  Wind,
  Waves,
  Droplets,
  Gauge,
} from "lucide-react";

export default function WeatherWidget() {
  return (
    <div className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl p-6 shadow-lg h-full">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-xl font-bold">
            Ocean Weather
          </h2>

          <p className="text-slate-500">
            Mumbai Coast
          </p>
        </div>

        <Sun
          size={42}
          className="text-yellow-500"
        />

      </div>

      <div className="mt-8">

        <h1 className="text-6xl font-bold">
          29°
        </h1>

        <p className="text-slate-500 mt-2">
          Clear Sky
        </p>

      </div>

      <div className="mt-8 grid grid-cols-2 gap-5">

        <div className="rounded-xl bg-slate-50 p-4">
          <Wind className="mb-2 text-cyan-600" />
          <p className="text-sm text-slate-500">
            Wind
          </p>
          <h3 className="font-bold">
            18 km/h
          </h3>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <Waves className="mb-2 text-blue-600" />
          <p className="text-sm text-slate-500">
            Wave Height
          </p>
          <h3 className="font-bold">
            2.3 m
          </h3>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <Droplets className="mb-2 text-cyan-600" />
          <p className="text-sm text-slate-500">
            Humidity
          </p>
          <h3 className="font-bold">
            72%
          </h3>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <Gauge className="mb-2 text-orange-500" />
          <p className="text-sm text-slate-500">
            Pressure
          </p>
          <h3 className="font-bold">
            1012 hPa
          </h3>
        </div>

      </div>

      <div className="mt-6 flex items-center gap-2 text-sm text-green-600">

        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />

        Updated just now

      </div>

    </div>
  );
}