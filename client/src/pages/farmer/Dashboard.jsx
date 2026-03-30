import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "../../components/TopBar";
import { MOCK_POLICIES, MOCK_FARMERS, generateMockWeather, CROP_DATA } from "../../services/mockData";
import { Shield, Cloud, Wallet, AlertTriangle, TrendingUp, ArrowRight } from "lucide-react";

export default function FarmerDashboard() {
  const navigate = useNavigate();
  const farmer = MOCK_FARMERS[0];
  const policies = MOCK_POLICIES.filter(p => p.farmerId === farmer._id);
  const activePolicies = policies.filter(p => p.status === "active");
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    setWeather(generateMockWeather(farmer.district));
  }, []);

  const totalCoverage = activePolicies.reduce((a, p) => a + p.coverageAmount, 0);
  const totalPremium = policies.reduce((a, p) => a + p.premium, 0);
  const walletBalance = 22000; // simulated from payouts

  return (
    <>
      <TopBar title={`Welcome, ${farmer.name}`} subtitle={`${farmer.district.charAt(0).toUpperCase() + farmer.district.slice(1)}, ${farmer.state}`} />
      <div className="app-content">
        {/* Alert Banner */}
        {weather && Number(weather.rainfall) < 20 && (
          <div className="card animate-fade-in-up" id="low-rainfall-alert" style={{ background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.3)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
            <AlertTriangle size={24} color="var(--danger-400)" />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: "var(--danger-400)", fontSize: "0.9rem" }}>⚠️ Low Rainfall Alert</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                Current rainfall in {farmer.district} is {weather.rainfall}mm — below normal range. Your policy may auto-trigger.
              </div>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="stat-grid stagger-children">
          <div className="stat-card animate-fade-in-up" id="stat-active-policies">
            <div className="stat-icon green"><Shield size={22} /></div>
            <div className="stat-value">{activePolicies.length}</div>
            <div className="stat-label">Active Policies</div>
            <div className="stat-change up">🛡️ Protected</div>
          </div>
          <div className="stat-card accent animate-fade-in-up" id="stat-total-coverage">
            <div className="stat-icon gold"><TrendingUp size={22} /></div>
            <div className="stat-value">₹{totalCoverage.toLocaleString()}</div>
            <div className="stat-label">Total Coverage</div>
            <div className="stat-change up">Across {activePolicies.length} crops</div>
          </div>
          <div className="stat-card info animate-fade-in-up" id="stat-weather">
            <div className="stat-icon blue"><Cloud size={22} /></div>
            <div className="stat-value">{weather?.rainfall || 0}mm</div>
            <div className="stat-label">Current Rainfall</div>
            <div className="stat-change down">{weather?.description}</div>
          </div>
          <div className="stat-card animate-fade-in-up" id="stat-wallet-balance">
            <div className="stat-icon green"><Wallet size={22} /></div>
            <div className="stat-value">₹{walletBalance.toLocaleString()}</div>
            <div className="stat-label">Wallet Balance</div>
            <div className="stat-change up">+₹22,000 payout</div>
          </div>
        </div>

        {/* Two Column */}
        <div className="grid-2">
          {/* Active Policies */}
          <div className="card animate-fade-in-up">
            <div className="card-header">
              <div>
                <div className="card-title">My Active Policies</div>
                <div className="card-subtitle">Auto-protected crops</div>
              </div>
              <button className="btn btn-sm btn-secondary" onClick={() => navigate("/farmer/policies")}>View All</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {policies.slice(0, 4).map((p) => {
                const crop = CROP_DATA[p.crop];
                return (
                  <div key={p._id} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.75rem", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                    <div style={{ fontSize: "1.8rem" }}>{crop?.emoji || "🌱"}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{crop?.name || p.crop}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{p.district} • {p.season.toUpperCase()} • ₹{p.coverageAmount.toLocaleString()} coverage</div>
                    </div>
                    <span className={`badge badge-${p.status}`}>{p.status}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Weather + Quick Actions */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Weather Card */}
            <div className="card animate-fade-in-up">
              <div className="card-header">
                <div>
                  <div className="card-title">Weather — {farmer.district.charAt(0).toUpperCase() + farmer.district.slice(1)}</div>
                  <div className="card-subtitle">Live conditions</div>
                </div>
                <div className="pulse-dot" style={{ marginLeft: "auto" }}></div>
              </div>
              {weather && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  {[
                    { label: "Rainfall", value: `${weather.rainfall}mm`, icon: "🌧️" },
                    { label: "Temperature", value: `${weather.temperature}°C`, icon: "🌡️" },
                    { label: "Humidity", value: `${weather.humidity}%`, icon: "💧" },
                    { label: "Wind", value: `${weather.windSpeed} km/h`, icon: "💨" },
                  ].map((m, i) => (
                    <div key={i} style={{ padding: "0.75rem", background: "rgba(15,23,42,0.5)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
                      <div style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>{m.icon}</div>
                      <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>{m.value}</div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{m.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="card animate-fade-in-up">
              <div className="card-title" style={{ marginBottom: "1rem" }}>Quick Actions</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <button className="btn btn-primary" style={{ width: "100%", justifyContent: "space-between" }} onClick={() => navigate("/farmer/buy")} id="quick-buy-insurance">
                  Buy New Insurance <ArrowRight size={16} />
                </button>
                <button className="btn btn-secondary" style={{ width: "100%", justifyContent: "space-between" }} onClick={() => navigate("/farmer/wallet")} id="quick-view-wallet">
                  View Wallet <ArrowRight size={16} />
                </button>
                <button className="btn btn-secondary" style={{ width: "100%", justifyContent: "space-between" }} onClick={() => navigate("/farmer/weather")} id="quick-weather-alerts">
                  Weather Alerts <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
