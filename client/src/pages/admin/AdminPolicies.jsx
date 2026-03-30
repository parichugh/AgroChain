import TopBar from "../../components/TopBar";
import { MOCK_POLICIES, CROP_DATA, MOCK_FARMERS } from "../../services/mockData";

export default function AdminPolicies() {
  return (
    <>
      <TopBar title="Policy Management" subtitle="View and manage all insurance policies" />
      <div className="app-content">
        <div className="card animate-fade-in-up">
          <div className="card-header">
            <div>
              <div className="card-title">All Policies</div>
              <div className="card-subtitle">{MOCK_POLICIES.length} policies found</div>
            </div>
            <button className="btn btn-primary btn-sm" id="admin-add-policy">+ New Policy</button>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Farmer</th>
                <th>Crop</th>
                <th>Season</th>
                <th>District</th>
                <th>Premium</th>
                <th>Coverage</th>
                <th>Threshold</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_POLICIES.map((p) => {
                const farmer = MOCK_FARMERS.find(f => f._id === p.farmerId);
                const crop = CROP_DATA[p.crop];
                return (
                  <tr key={p._id}>
                    <td style={{ fontFamily: "monospace", fontSize: "0.75rem" }}>{p._id}</td>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{farmer?.name || "—"}</td>
                    <td>{crop?.emoji} {crop?.name}</td>
                    <td style={{ textTransform: "uppercase" }}>{p.season}</td>
                    <td style={{ textTransform: "capitalize" }}>{p.district}</td>
                    <td>₹{p.premium}</td>
                    <td style={{ fontWeight: 600 }}>₹{p.coverageAmount.toLocaleString()}</td>
                    <td>&lt;{p.rainfallThreshold}mm</td>
                    <td><span className={`badge badge-${p.status}`}>{p.status}</span></td>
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
