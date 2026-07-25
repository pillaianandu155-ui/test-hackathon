import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardCards from "@/components/dashboard/DashboardCards";
import AIInsights from "@/components/dashboard/AIInsights";
import RecentAlerts from "@/components/dashboard/RecentAlerts";
import TemperatureChart from "@/components/dashboard/TemperatureChart";
import MapWrapper from "@/components/map/MapWrapper";
import WeatherWidget from "@/components/dashboard/WeatherWidget";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 sm:space-y-8 pb-4">
        {/* Header */}
        <div className="flex flex-col gap-1 border-b border-slate-200/70 pb-5 sm:pb-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_0_4px_rgba(6,182,212,0.15)]" />
            <span className="text-xs font-medium uppercase tracking-widest text-cyan-600">
              Live monitoring
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-800">
            Ocean Intelligence Dashboard
          </h1>

          <p className="mt-1 max-w-2xl text-sm sm:text-base text-slate-500">
            Monitor marine ecosystems, fisheries, weather, and AI insights in one place.
          </p>
        </div>

        {/* Summary cards */}
        <DashboardCards />

        {/* Map + AI Insights */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-3">
          <div className="h-[320px] sm:h-[400px] xl:h-[500px] xl:col-span-2 overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/70 shadow-md">
            <MapWrapper />
          </div>

          <div className="min-w-0">
            <AIInsights />
          </div>
        </div>

        {/* Temperature chart + Weather */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-3">
          <div className="min-w-0 xl:col-span-2">
            <TemperatureChart />
          </div>

          <div className="min-w-0">
            <WeatherWidget />
          </div>
        </div>

        {/* Alerts */}
        <div>
          <RecentAlerts />
        </div>
      </div>
    </DashboardLayout>
  );
}












// import DashboardLayout from "@/components/dashboard/DashboardLayout";
// import DashboardCards from "@/components/dashboard/DashboardCards";
// import AIInsights from "@/components/dashboard/AIInsights";
// import RecentAlerts from "@/components/dashboard/RecentAlerts";
// import TemperatureChart from "@/components/dashboard/TemperatureChart";
// import MapWrapper from "@/components/map/MapWrapper";
// import WeatherWidget from "@/components/dashboard/WeatherWidget";

// export default function DashboardPage() {
//   return (
//     <DashboardLayout>
//       <div className="space-y-8">
//         <div>
//           <h1 className="text-4xl font-bold text-slate-800">
//             Ocean Intelligence Dashboard
//           </h1>

//           <p className="mt-2 text-slate-500">
//             Monitor marine ecosystems, fisheries, weather, and AI insights in one place.
//           </p>
//         </div>

//         <DashboardCards />

//         <div className="grid grid grid-cols-1 xl:grid-cols-3 gap-6 gap-6">
//           <div className="xl:col-span-2 h-[500px] overflow-hidden rounded-3xl shadow-md">
//             <MapWrapper />
//           </div>

//           <AIInsights />
//         </div>

//         <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

//   <div className="xl:col-span-2">
//     <TemperatureChart />
//   </div>

//   <WeatherWidget />

// </div>

// <div className="mt-6">
//   <RecentAlerts />
// </div>
//       </div>
//     </DashboardLayout>
//   );
// }