"use client";

import dynamic from "next/dynamic";

const OceanMap = dynamic(() => import("./OceanMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      Loading Ocean Map...
    </div>
  ),
});

export default function MapWrapper() {
  return <OceanMap />;
}