import { useNavigate } from "react-router-dom";
import { Users, Shield, Cloud, BarChart3, UserCheck } from "lucide-react";

export default function Landing() {
  const navigate = useNavigate();

  const panels = [
    { key: "farmer", icon: "👨‍🌾", title: "Farmer Portal", desc: "View policies, weather alerts, and wallet. Buy crop insurance instantly.", color: "#10b981" },
    { key: "admin", icon: "🛡️", title: "Super Admin", desc: "Consolidated control: Manage policies, pricing, risk heatmaps, and live oracle feeds.", color: "#3b82f6" },
    { key: "agent", icon: "🤝", title: "VLE Agent", desc: "Farmer onboarding, KYC verification, and commission tracking for rural areas.", color: "#ec4899" },
  ];

  const stats = [
    { value: "150M+", label: "Farmers in India", icon: "👨‍🌾" },
    { value: "70%", label: "Currently Uninsured", icon: "⚠️" },
    { value: "<5min", label: "Payout Speed", icon: "⚡" },
    { value: "30%", label: "Cheaper Than Traditional", icon: "💰" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--surface-primary)" }}>
      {/* Hero */}
      <div className="hero">
        <div className="hero-badge">
          <span className="pulse-dot"></span>
          Blockchain-Powered Parametric Insurance
        </div>
        <h1>
          Insurance That<br />
          <span className="gradient-text">Pays Before You Ask</span>
        </h1>
        <p>
          AgroChain uses smart contracts and real-time weather data to automatically protect Indian farmers. No claims. No paperwork. Instant payouts.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary btn-lg" onClick={() => navigate("/farmer")} id="hero-get-started-btn">
            Get Started as Farmer
          </button>
          <button className="btn btn-secondary btn-lg" onClick={() => navigate("/admin")} id="hero-admin-btn">
            Admin Dashboard →
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <div className="stat-grid stagger-children">
          {stats.map((s, i) => (
            <div key={i} className="stat-card animate-fade-in-up">
              <div className="stat-icon green" style={{ fontSize: "1.5rem" }}>{s.icon}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 800, textAlign: "center", marginBottom: "0.5rem" }}>
          How It Works
        </h2>
        <p style={{ textAlign: "center", color: "var(--text-muted)", marginBottom: "3rem", fontSize: "1rem" }}>
          Four simple steps. Zero bureaucracy.
        </p>
        <div className="grid-4 stagger-children" style={{ marginBottom: "4rem" }}>
          {[
            { step: "01", emoji: "📝", title: "Register", desc: "Aadhaar + land records in 2 minutes" },
            { step: "02", emoji: "🌾", title: "Select Crop", desc: "Choose crop, season, and coverage" },
            { step: "03", emoji: "💳", title: "Pay Premium", desc: "₹50–₹500 via UPI, instant activation" },
            { step: "04", emoji: "💸", title: "Auto Payout", desc: "Smart contract triggers. Money sent instantly." },
          ].map((item, i) => (
            <div key={i} className="card animate-fade-in-up" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "0.7rem", color: "var(--primary-400)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "0.5rem" }}>STEP {item.step}</div>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>{item.emoji}</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.25rem" }}>{item.title}</div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 800, textAlign: "center", marginBottom: "2rem" }}>
          Why <span style={{ color: "var(--primary-400)" }}>AgroChain</span>?
        </h2>
        <div className="card" style={{ overflow: "hidden" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Traditional Insurance</th>
                <th style={{ color: "var(--primary-400)" }}>AgroChain</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Payout Speed", "3–6 months", "⚡ Instant"],
                ["Claims Process", "Manual paperwork", "🤖 Fully Automatic"],
                ["Transparency", "Opaque", "🔗 On-chain audit trail"],
                ["Cost", "High premiums", "💰 30% cheaper"],
                ["Trust", "Trust issues", "🛡️ Trustless smart contracts"],
              ].map(([feature, trad, agro], i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{feature}</td>
                  <td style={{ color: "var(--danger-400)" }}>{trad}</td>
                  <td style={{ color: "var(--primary-400)", fontWeight: 600 }}>{agro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Panel Selector */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 2rem" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 800, textAlign: "center", marginBottom: "0.5rem" }}>
          Choose Your Panel
        </h2>
        <p style={{ textAlign: "center", color: "var(--text-muted)", marginBottom: "2rem" }}>
          Three specialized interfaces. One unified platform.
        </p>
        <div className="panel-grid stagger-children">
          {panels.map((p) => (
            <div key={p.key} className="panel-card animate-fade-in-up" onClick={() => navigate(`/${p.key}`)} id={`panel-card-${p.key}`}>
              <div className="panel-card-icon" style={{ background: `${p.color}15` }}>
                {p.icon}
              </div>
              <div className="panel-card-title">{p.title}</div>
              <div className="panel-card-desc">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "3rem 2rem", borderTop: "1px solid var(--border-subtle)", marginTop: "2rem" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.2rem", marginBottom: "0.5rem" }}>
          <span style={{ color: "var(--primary-400)" }}>Agro</span>Chain
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>
          Making Indian farmers financially shock-proof against climate change.
        </p>
        <p style={{ color: "var(--text-muted)", fontSize: "0.7rem", marginTop: "1rem" }}>
          © 2026 AgroChain. Built on Polygon. Powered by Chainlink Oracles.
        </p>
      </footer>
    </div>
  );
}
