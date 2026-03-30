import { useState } from "react";
import TopBar from "../../components/TopBar";
import { CROP_DATA, DISTRICTS } from "../../services/mockData";

export default function PremiumEngine() {
  const [selectedCrop, setSelectedCrop] = useState("wheat");
  const [selectedDistrict, setSelectedDistrict] = useState("ludhiana");
  const [landArea, setLandArea] = useState(5);

  const crop = CROP_DATA[selectedCrop];
  const district = DISTRICTS[selectedDistrict];

  // Premium calculation engine
  const riskMultiplier = selectedDistrict === "jaipur" ? 1.4 : selectedDistrict === "bathinda" ? 1.3 : selectedDistrict === "nagpur" ? 1.2 : 1.0;
  const seasonMultiplier = crop?.season === "kharif" ? 1.15 : 1.0;
  const basePremium = crop?.basePremium || 200;
  const calculatedPremium = Math.round(basePremium * landArea * riskMultiplier * seasonMultiplier * 0.1);
  const coverage = Math.round((crop?.baseCoverage || 15000) * landArea * 0.8);

  return (
    <>
      <TopBar title="Premium Pricing Engine" subtitle="Dynamic premium calculator based on crop, location, and risk factors" />
      <div className="app-content">
        <div className="grid-2">
          {/* Calculator */}
          <div className="card animate-fade-in-up">
            <div className="card-title" style={{ marginBottom: "1.5rem" }}>Calculate Premium</div>
            <div className="form-group">
              <label className="form-label">Crop Type</label>
              <select className="form-select" value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value)} id="engine-crop-select">
                {Object.entries(CROP_DATA).map(([key, c]) => (
                  <option key={key} value={key}>{c.emoji} {c.name} ({c.season})</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">District</label>
              <select className="form-select" value={selectedDistrict} onChange={(e) => setSelectedDistrict(e.target.value)} id="engine-district-select">
                {Object.entries(DISTRICTS).map(([id, data]) => (
                  <option key={id} value={id}>{id.charAt(0).toUpperCase() + id.slice(1)} — {data.state}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Land Area (acres)</label>
              <input className="form-input" type="number" min="0.5" step="0.5" value={landArea} onChange={(e) => setLandArea(parseFloat(e.target.value) || 1)} id="engine-land-input" />
            </div>
          </div>

          {/* Results */}
          <div className="card animate-fade-in-up" style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.06), rgba(59,130,246,0.04))" }}>
            <div className="card-title" style={{ marginBottom: "1.5rem" }}>Premium Breakdown</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                { label: "Crop", value: `${crop?.emoji} ${crop?.name}` },
                { label: "Season", value: crop?.season?.toUpperCase() },
                { label: "Base Rate", value: `₹${basePremium}/acre` },
                { label: "Risk Multiplier", value: `${riskMultiplier}x`, color: riskMultiplier > 1.2 ? "var(--danger-400)" : "var(--primary-400)" },
                { label: "Season Multiplier", value: `${seasonMultiplier}x` },
                { label: "Land Area", value: `${landArea} acres` },
              ].map((row, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid var(--border-subtle)" }}>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>{row.label}</span>
                  <span style={{ fontWeight: 600, color: row.color || "var(--text-primary)" }}>{row.value}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "1.5rem", padding: "1.5rem", background: "rgba(16,185,129,0.08)", borderRadius: "var(--radius-lg)", textAlign: "center" }}>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.25rem" }}>Calculated Premium</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", fontWeight: 900, color: "var(--accent-400)" }}>₹{calculatedPremium}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>Coverage: <span style={{ color: "var(--primary-400)", fontWeight: 700 }}>₹{coverage.toLocaleString()}</span></div>
            </div>
          </div>
        </div>

        {/* Rate Card */}
        <div className="card animate-fade-in-up" style={{ marginTop: "1.5rem" }}>
          <div className="card-header">
            <div className="card-title">Crop Rate Card</div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Crop</th>
                <th>Season</th>
                <th>Base Premium/acre</th>
                <th>Base Coverage/acre</th>
                <th>Rainfall Trigger</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(CROP_DATA).map(([key, c]) => (
                <tr key={key}>
                  <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{c.emoji} {c.name}</td>
                  <td style={{ textTransform: "uppercase" }}>{c.season}</td>
                  <td>₹{c.basePremium}</td>
                  <td>₹{c.baseCoverage.toLocaleString()}</td>
                  <td>&lt;20mm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
