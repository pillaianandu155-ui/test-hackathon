"use client";

import "leaflet/dist/leaflet.css";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

import { oceanStations } from "@/data/oceanStations";
import {
  greenIcon,
  yellowIcon,
  redIcon,
} from "./markerIcons";

export default function OceanMap() {
  return (
    <div className="relative h-full w-full rounded-3xl overflow-hidden">

      <MapContainer
        center={[15, 80]}
        zoom={4}
        scrollWheelZoom
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {oceanStations.map((station) => {
          const icon =
            station.status === "healthy"
              ? greenIcon
              : station.status === "moderate"
              ? yellowIcon
              : redIcon;

          return (
            <Marker
              key={station.id}
              position={station.position}
              icon={icon}
            >
              <Popup>
                <div className="min-w-[220px] space-y-2">

                  <h2 className="text-lg font-bold text-sky-700">
                    🌊 {station.name}
                  </h2>

                  <hr />

                  <div className="space-y-1 text-sm">

                    <p>
                      🌡 <strong>Temperature:</strong>{" "}
                      {station.temperature}
                    </p>

                    <p>
                      🌊 <strong>Wave Height:</strong>{" "}
                      {station.waves}
                    </p>

                    <p>
                      🧂 <strong>Salinity:</strong>{" "}
                      {station.salinity}
                    </p>

                    <p>
                      🛢 <strong>Pollution:</strong>{" "}
                      {station.pollution}
                    </p>

                    <p>
  🐟 <strong>Fishing Potential:</strong>{" "}
  {station.fishing}
</p>
                  </div>

                  <div className="mt-3 rounded-xl bg-sky-50 p-3">

                    <p className="text-xs text-slate-500">
                      Ocean Status
                    </p>

                    <p
                      className={`font-semibold ${
                        station.status === "healthy"
                          ? "text-green-600"
                          : station.status === "moderate"
                          ? "text-yellow-600"
                          : "text-red-600"
                      }`}
                    >
                      {station.status.toUpperCase()}
                    </p>

                  </div>

                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Floating Legend */}
      <div className="absolute bottom-4 right-4 z-[1000] rounded-2xl bg-white/90 p-4 shadow-xl backdrop-blur-md">

        <h3 className="mb-3 text-sm font-bold text-slate-800">
          🗺 Map Legend
        </h3>

        <div className="space-y-2 text-sm">

          <div className="flex items-center gap-2">
            <span>🟢</span>
            <span>Healthy Ocean</span>
          </div>

          <div className="flex items-center gap-2">
            <span>🟡</span>
            <span>Moderate Conditions</span>
          </div>

          <div className="flex items-center gap-2">
            <span>🔴</span>
            <span>Warning Area</span>
          </div>

          <div className="flex items-center gap-2">
            <span>🐟</span>
            <span>Fishing Zone</span>
          </div>

        </div>
      </div>

    </div>
  );
}