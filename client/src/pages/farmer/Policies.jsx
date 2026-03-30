import TopBar from "../../components/TopBar";
import { MOCK_POLICIES, CROP_DATA } from "../../services/mockData";

export default function FarmerPolicies() {
  const policies = MOCK_POLICIES;

  return (
    <>
      <TopBar title="My Policies" subtitle="All crop insurance policies" />
      <div className="app-content">
        <div className="card animate-fade-in-up">
          <div className="card-header">
            <div>
              <div className="card-title">Insurance Policies</div>
              <div className="card-subtitle">{policies.length} total policies</div>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Crop</th>
                <th>Season</th>
                <th>District</th>
                <th>Premium</th>
                <th>Coverage</th>
                <th>Threshold</th>
                <th>Status</th>
                <th>Payout</th>
              </tr>
            </thead>
            <tbody>
              {policies.map((p) => {
                const crop = CROP_DATA[p.crop];
                return (
                  <tr key={p._id}>
                    <td style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <span style={{ fontSize: "1.2rem" }}>{crop?.emoji || "🌱"}</span>
                      <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{crop?.name || p.crop}</span>
                    </td>
                    <td style={{ textTransform: "uppercase" }}>{p.season}</td>
                    <td style={{ textTransform: "capitalize" }}>{p.district}</td>
                    <td>₹{p.premium}</td>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>₹{p.coverageAmount.toLocaleString()}</td>
                    <td>&lt;{p.rainfallThreshold}mm</td>
                    <td><span className={`badge badge-${p.status}`}>{p.status}</span></td>
                    <td style={{ fontWeight: 600, color: p.payoutAmount > 0 ? "var(--primary-400)" : "var(--text-muted)" }}>
                      {p.payoutAmount > 0 ? `₹${p.payoutAmount.toLocaleString()}` : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
