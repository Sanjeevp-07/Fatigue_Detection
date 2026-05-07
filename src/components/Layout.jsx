// ─────────────────────────────────────────────
// Layout.jsx  — shared shell for all pages
// ─────────────────────────────────────────────
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'Nunito','Segoe UI',sans-serif" }}>
      <Sidebar />
      <main style={{ flex: 1, overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
}


// ─────────────────────────────────────────────
// App.jsx  — router wiring  (paste into your App.jsx)
// ─────────────────────────────────────────────
//
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Layout              from "./components/Layout";
// import HomePage            from "./pages/HomePage";
// import FatigueDetectionPage from "./pages/FatigueDetectionPage";
//
// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Layout />}>
//           {/* Profile button → Home page */}
//           <Route index element={<HomePage />} />
//
//           {/* Dashboard button → Fatigue Analysis page */}
//           <Route path="fatigue" element={<FatigueDetectionPage />} />
//
//           {/* Add more routes here as you build them */}
//           {/* <Route path="live"      element={<LiveMonitorPage />} /> */}
//           {/* <Route path="collect"   element={<CollectDataPage />} /> */}
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   );
// }