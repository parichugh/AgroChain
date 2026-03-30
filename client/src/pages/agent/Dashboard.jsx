import TopBar from "../../components/TopBar";
import { MOCK_FARMERS, MOCK_POLICIES } from "../../services/mockData";
import { Users, Shield, Wallet, UserCheck, Wifi, WifiOff } from "lucide-react";

export default function AgentDashboard() {
  const kycPending = MOCK_FARMERS.filter(f => !f.kycVerified).length;
  const totalOnboarded = MOCK_FARMERS.length;
  const commission = MOCK_POLICIES.reduce((a, p) => a + Math.round(p.premium * 0.15), 0);
  const isOnline = true;

  return (
    <>
      <TopBar title="VLE Agent Dashboard" subtitle="Farmer onboarding and support interface" />
      <div className="app-content">
        {/* Online/Offline Indicator */}
        <div className="card animate-fade-in-up" style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem", background: isOnline ? "rgba(16,185,129,0.06)" : "rgba(239,68,68,0.06)", borderColor: isOnline ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)" }}>
          {isOnline ? <Wifi size={20} color="var(--primary-400)" /> : <WifiOff size={20} color="var(--danger-400)" />}
          <div>
            <div style={{ fontWeight: 600, fontSize: "0.9rem", color: isOnline ? "var(--primary-400)" : "var(--danger-400)" }}>
              {isOnline ? "🟢 Online — Connected" : "🔴 Offline Mode"}
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
              {isOnline ? "All data synced. Real-time updates active." : "Changes will sync when connection is restored."}
            </div>
          </div>
        </div>

        <div className="stat-grid stagger-children">
          <div className="stat-card animate-fade-in-up">
            <div className="stat-icon green"><Users size={22} /></div>
            <div className="stat-value">{totalOnboarded}</div>
            <div className="stat-label">Farmers Onboarded</div>
            <div className="stat-change up">↑ 3 this week</div>
          </div>
          <div className="stat-card danger animate-fade-in-up">
            <div className="stat-icon red"><UserCheck size={22} /></div>
            <div className="stat-value">{kycPending}</div>
            <div className="stat-label">KYC Pending</div>
            <div className="stat-change down">Needs attention</div>
          </div>
          <div className="stat-card accent animate-fade-in-up">
            <div className="stat-icon gold"><Wallet size={22} /></div>
            <div className="stat-value">₹{commission}</div>
            <div className="stat-label">Commission Earned</div>
            <div className="stat-change up">15% of premiums</div>
          </div>
          <div className="stat-card info animate-fade-in-up">
            <div className="stat-icon blue"><Shield size={22} /></div>
            <div className="stat-value">{MOCK_POLICIES.length}</div>
            <div className="stat-label">Policies Sold</div>
          </div>
        </div>

        {/* Recent Onboarded */}
        <div className="card animate-fade-in-up">
          <div className="card-header">
            <div className="card-title">Recently Onboarded Farmers</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {MOCK_FARMERS.map((f) => (
              <div key={f._id} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.75rem", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                <div className="sidebar-avatar" style={{ width: 40, height: 40, fontSize: "0.8rem" }}>
                  {f.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{f.name}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{f.district} • {f.state} • {f.landArea} acres</div>
                </div>
                <span className={`badge ${f.kycVerified ? "badge-active" : "badge-high"}`}>
                  {f.kycVerified ? "✓ KYC Done" : "⏳ Pending"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
