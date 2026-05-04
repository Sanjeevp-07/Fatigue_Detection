import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import HomePage from "./pages/HomePage";
import LiveEEGPage from "./pages/LiveEEGPage";
import DataCollectPage from "./pages/DataCollectPage";
import FatigueDetectionPage from "./pages/FatigueDetectionPage";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: "100vh", background: "radial-gradient(circle at top, #1e293b, #020617)" }}>
        <Nav />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/live" element={<LiveEEGPage />} />
          <Route path="/collect" element={<DataCollectPage />} />
          <Route path="/analyze" element={<FatigueDetectionPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}