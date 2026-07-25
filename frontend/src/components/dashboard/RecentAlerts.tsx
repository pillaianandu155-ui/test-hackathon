export default function RecentAlerts() {
  const alerts = [
    {
      title: "Cyclone Warning",
      color: "bg-red-500",
    },
    {
      title: "High Waves",
      color: "bg-orange-500",
    },
    {
      title: "Oil Spill Monitoring",
      color: "bg-yellow-500",
    },
    {
      title: "Coral Reef Safe",
      color: "bg-green-500",
    },
  ];

  return (
    <div className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl p-6 shadow-lg">
      <h2 className="mb-6 text-xl font-bold">
        🚨 Recent Alerts
      </h2>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.title}
            className="flex items-center gap-3 rounded-xl bg-slate-50 p-4"
          >
            <div
              className={`h-3 w-3 rounded-full ${alert.color}`}
            />

            <span>{alert.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}