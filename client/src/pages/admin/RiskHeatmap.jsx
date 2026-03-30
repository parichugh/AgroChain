import { useState, useEffect } from "react";
import TopBar from "../../components/TopBar";
import { DISTRICTS, generateMockWeather } from "../../services/mockData";

export default function InsurerRiskMaps() {
  const [zones, setZones] = useState([]);

  useEffect(() => {
    const data = Object.entries(DISTRICTS).map(([id, info]) => {
      const weather = generateMockWeather(id);
      const riskScore = weather.rainfall < 10 ? 90 : weather.rainfall < 20 ? 70 : weather.rainfall < 40 ? 40 : 15;
      return { id, ...info, ...weather, riskScore };
    });
    data.sort((a, b) => b.riskScore - a.riskScore);
    setZones(data);
  }, []);

  const getRiskColor = (score) => {
    if (score >= 80) return "#ef4444";
    if (score >= 60) return "#f97316";
    if (score >= 35) return "#fbbf24";
    return "#10b981";
  };

  return (
    <>
      <TopBar title="Risk Heatmap" subtitle="Geographic risk visualization for underwriting decisions" />
      <div className="app-content">
        {/* Visual Risk Map Grid */}
        <div className="card animate-fade-in-up" style={{ marginBottom: "1.5rem" }}>
          <div className="card-title" style={{ marginBottom: "1.5rem" }}>District Risk Heatmap</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "0.75rem" }}>
            {zones.map((z) => (
              <div key={z.id} style={{
                padding: "1.25rem",
                borderRadius: "var(--radius-lg)",
                background: `${getRiskColor(z.riskScore)}12`,
                border: `2px solid ${getRiskColor(z.riskScore)}30`,
                textAlign: "center",
                transition: "all 0.2s",
                cursor: "pointer",
              }}>
                <div style={{ textTransform: "capitalize", fontWeight: 700, fontSize: "1rem", marginBottom: "0.25rem" }}>{z.id}</div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>{z.state}</div>
                <div style={{
                  width: 56, height: 56, borderRadius: "50%",
                  background: `${getRiskColor(z.riskScore)}25`,
                  border: `3px solid ${getRiskColor(z.riskScore)}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 0.5rem",
                  fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.1rem",
                  color: getRiskColor(z.riskScore),
                }}>
                  {z.riskScore}
                </div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                  🌧️ {z.rainfall}mm • 🌡️ {z.temperature}°C
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="card animate-fade-in-up">
          <div className="card-title" style={{ marginBottom: "1rem" }}>Risk Score Legend</div>
          <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            {[
              { label: "Critical (80-100)", color: "#ef4444", desc: "Immediate underwriting review" },
              { label: "High (60-79)", color: "#f97316", desc: "Elevated premium required" },
              { label: "Moderate (35-59)", color: "#fbbf24", desc: "Standard rates apply" },
              { label: "Low (0-34)", color: "#10b981", desc: "Favorable conditions" },
            ].map((l, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <div style={{ width: 16, height: 16, borderRadius: 4, background: l.color }}></div>
                <div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600 }}>{l.label}</div>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{l.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
