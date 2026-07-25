import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50">
      <Sidebar />

      <div className="min-w-0 lg:pl-72">
        <Navbar />

        <main className="p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

















// import Sidebar from "../sidebar/Sidebar";
// import Navbar from "../navbar/Navbar";

// export default function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50">
//       <div className="flex">
//         <Sidebar />

//         <div className="min-w-0 flex-1">
//           <Navbar />

//           <main className="p-4 md:p-6 lg:p-8">
//             {children}
//           </main>
//         </div>
//       </div>
//     </div>
//   );
// }