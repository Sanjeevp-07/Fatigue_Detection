import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import LiveEEGPage from "./pages/LiveEEGPage";
import DataCollectPage from "./pages/DataCollectPage";
import FatigueDetectionPage from "./pages/FatigueDetectionPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="live" element={<LiveEEGPage />} />
          <Route path="collect" element={<DataCollectPage />} />
          <Route path="analyze" element={<FatigueDetectionPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}