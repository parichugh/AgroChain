import { NavLink, useLocation } from "react-router-dom";
import { Home, Users, FileText, Cloud, Wallet, Settings, Shield, Activity, UserCheck, BarChart3, MapPin, CreditCard, Radio, Menu, X } from "lucide-react";
import { useState } from "react";

const PANELS = {
  farmer: {
    title: "Farmer",
    subtitle: "Portal",
    links: [
      { to: "/farmer", icon: Home, label: "Dashboard", end: true },
      { to: "/farmer/policies", icon: FileText, label: "My Policies" },
      { to: "/farmer/buy", icon: Shield, label: "Buy Insurance" },
      { to: "/farmer/weather", icon: Cloud, label: "Weather Alerts" },
      { to: "/farmer/wallet", icon: Wallet, label: "Wallet" },
    ],
  },
  admin: {
    title: "Super",
    subtitle: "Admin",
    links: [
      { to: "/admin", icon: BarChart3, label: "Overview", end: true },
      { to: "/admin/policies", icon: FileText, label: "Policies" },
      { to: "/admin/farmers", icon: Users, label: "Farmers" },
      { to: "/admin/pricing", icon: CreditCard, label: "Premium Engine" },
      { to: "/admin/risk", icon: MapPin, label: "Risk Heatmap" },
      { to: "/admin/oracle", icon: Activity, label: "Oracle Feed" },
      { to: "/admin/payouts", icon: Wallet, label: "Payouts" },
    ],
  },
  agent: {
    title: "VLE Agent",
    subtitle: "Interface",
    links: [
      { to: "/agent", icon: UserCheck, label: "Dashboard", end: true },
      { to: "/agent/onboard", icon: Users, label: "Onboard Farmer" },
      { to: "/agent/kyc", icon: Shield, label: "KYC Queue" },
      { to: "/agent/commission", icon: Wallet, label: "Commission" },
    ],
  },
};

export default function Sidebar({ panel = "farmer" }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const config = PANELS[panel] || PANELS.farmer;

  return (
    <>
      <button className="sidebar-toggle" onClick={() => setMobileOpen(!mobileOpen)} id="sidebar-toggle-btn">
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className={`app-sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">🌾</div>
          <div>
            <h1>AgroChain</h1>
            <span>{config.subtitle}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-title">Navigation</div>
          {config.links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
              onClick={() => setMobileOpen(false)}
              id={`nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <link.icon className="sidebar-link-icon" size={20} />
              {link.label}
            </NavLink>
          ))}

          <div className="sidebar-section-title" style={{ marginTop: "1.5rem" }}>Switch Panel</div>
          {Object.entries(PANELS).map(([key, p]) => (
            <NavLink
              key={key}
              to={`/${key}`}
              className={`sidebar-link ${panel === key ? "active" : ""}`}
              onClick={() => setMobileOpen(false)}
              id={`panel-switch-${key}`}
            >
              <Settings className="sidebar-link-icon" size={20} />
              {p.title}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <NavLink to="/" className="sidebar-link" onClick={() => setMobileOpen(false)} id="nav-home-link">
            <Home className="sidebar-link-icon" size={20} />
            Home
          </NavLink>
        </div>
      </aside>

      {mobileOpen && <div className="modal-overlay" style={{ zIndex: 99 }} onClick={() => setMobileOpen(false)} />}
    </>
  );
}
