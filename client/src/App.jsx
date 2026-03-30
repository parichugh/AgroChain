import { BrowserRouter, Routes, Route } from "react-router-dom";
import PanelLayout from "./components/PanelLayout";
import Landing from "./pages/Landing";

// Farmer Panel
import FarmerDashboard from "./pages/farmer/Dashboard";
import FarmerPolicies from "./pages/farmer/Policies";
import BuyInsurance from "./pages/farmer/BuyInsurance";
import FarmerWeather from "./pages/farmer/Weather";
import FarmerWallet from "./pages/farmer/Wallet";

// Admin Panel (Consolidated)
import AdminDashboard from "./pages/admin/Dashboard";
import AdminPolicies from "./pages/admin/AdminPolicies";
import AdminFarmers from "./pages/admin/AdminFarmers";
import AdminPayouts from "./pages/admin/AdminPayouts";
import PremiumEngine from "./pages/admin/PremiumEngine";
import RiskHeatmap from "./pages/admin/RiskHeatmap";
import OracleFeed from "./pages/admin/OracleFeed";

// Agent Panel
import AgentDashboard from "./pages/agent/Dashboard";
import OnboardFarmer from "./pages/agent/OnboardFarmer";
import KYCQueue from "./pages/agent/KYCQueue";
import Commission from "./pages/agent/Commission";

import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing */}
        <Route path="/" element={<Landing />} />

        {/* Farmer Panel */}
        <Route element={<PanelLayout panel="farmer" />}>
          <Route path="/farmer" element={<FarmerDashboard />} />
          <Route path="/farmer/policies" element={<FarmerPolicies />} />
          <Route path="/farmer/buy" element={<BuyInsurance />} />
          <Route path="/farmer/weather" element={<FarmerWeather />} />
          <Route path="/farmer/wallet" element={<FarmerWallet />} />
        </Route>

        {/* Admin Panel (Super-Admin) */}
        <Route element={<PanelLayout panel="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/policies" element={<AdminPolicies />} />
          <Route path="/admin/farmers" element={<AdminFarmers />} />
          <Route path="/admin/pricing" element={<PremiumEngine />} />
          <Route path="/admin/risk" element={<RiskHeatmap />} />
          <Route path="/admin/oracle" element={<OracleFeed />} />
          <Route path="/admin/payouts" element={<AdminPayouts />} />
        </Route>

        {/* Agent Panel */}
        <Route element={<PanelLayout panel="agent" />}>
          <Route path="/agent" element={<AgentDashboard />} />
          <Route path="/agent/onboard" element={<OnboardFarmer />} />
          <Route path="/agent/kyc" element={<KYCQueue />} />
          <Route path="/agent/commission" element={<Commission />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
