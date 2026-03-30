import TopBar from "../../components/TopBar";
import { MOCK_FARMERS } from "../../services/mockData";

export default function AdminFarmers() {
  return (
    <>
      <TopBar title="Farmers" subtitle="Registered farmer database" />
      <div className="app-content">
        <div className="card animate-fade-in-up">
          <div className="card-header">
            <div>
              <div className="card-title">All Farmers</div>
              <div className="card-subtitle">{MOCK_FARMERS.length} registered</div>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Aadhaar</th>
                <th>Phone</th>
                <th>District</th>
                <th>State</th>
                <th>Land (Acres)</th>
                <th>UPI</th>
                <th>KYC</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_FARMERS.map((f) => (
                <tr key={f._id}>
                  <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{f.name}</td>
                  <td style={{ fontFamily: "monospace", fontSize: "0.8rem" }}>{f.aadhaar}</td>
                  <td>{f.phone}</td>
                  <td style={{ textTransform: "capitalize" }}>{f.district}</td>
                  <td>{f.state}</td>
                  <td>{f.landArea}</td>
                  <td style={{ fontSize: "0.8rem" }}>{f.upiId}</td>
                  <td>
                    <span className={`badge ${f.kycVerified ? "badge-active" : "badge-high"}`}>
                      {f.kycVerified ? "✓ Verified" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
