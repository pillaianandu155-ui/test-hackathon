import {
  Waves,
  CloudSun,
  Fish,
  ShieldAlert,
} from "lucide-react";

import StatCard from "./StatCard";

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="Ocean Health"
        value={98}
        suffix="%"
        icon={<Waves className="text-cyan-600" />}
        trend="+2.4%"
        positive
      />

      <StatCard
        title="Sea Temperature"
        value={29}
        suffix="°C"
        icon={<CloudSun className="text-yellow-500" />}
        trend="+1.2%"
        positive
      />

      <StatCard
        title="Fishing Zones"
        value={42}
        icon={<Fish className="text-blue-600" />}
        trend="+4"
        positive
      />

      <StatCard
        title="Active Alerts"
        value={3}
        icon={<ShieldAlert className="text-red-600" />}
        trend="-2"
        positive={false}
      />

    </div>
  );
}