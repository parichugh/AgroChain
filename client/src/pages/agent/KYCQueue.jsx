import TopBar from "../../components/TopBar";
import { MOCK_FARMERS } from "../../services/mockData";

export default function KYCQueue() {
  const pending = MOCK_FARMERS.filter(f => !f.kycVerified);
  const verified = MOCK_FARMERS.filter(f => f.kycVerified);

  return (
    <>
      <TopBar title="KYC Verification" subtitle="Manage farmer identity verification" />
      <div className="app-content">
        {/* Pending */}
        <div className="card animate-fade-in-up" style={{ marginBottom: "1.5rem" }}>
          <div className="card-header">
            <div>
              <div className="card-title">⏳ Pending Verification ({pending.length})</div>
              <div className="card-subtitle">Requires document review</div>
            </div>
          </div>
          {pending.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">✅</div>
              <div className="empty-state-title">All Clear!</div>
              <p>No pending KYC verifications.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {pending.map((f) => (
                <div key={f._id} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1rem", borderRadius: "var(--radius-md)", border: "1px solid rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.04)" }}>
                  <div className="sidebar-avatar" style={{ width: 44, height: 44, background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                    {f.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{f.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Aadhaar: {f.aadhaar} • {f.phone}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{f.district}, {f.state}</div>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button className="btn btn-primary btn-sm" id={`kyc-approve-${f._id}`}>✓ Approve</button>
                    <button className="btn btn-danger btn-sm" id={`kyc-reject-${f._id}`}>✕ Reject</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Verified */}
        <div className="card animate-fade-in-up">
          <div className="card-header">
            <div>
              <div className="card-title">✅ Verified ({verified.length})</div>
              <div className="card-subtitle">Successfully verified farmers</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {verified.map((f) => (
              <div key={f._id} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.75rem", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                <div className="sidebar-avatar" style={{ width: 40, height: 40 }}>
                  {f.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{f.name}</div>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{f.district}, {f.state}</div>
                </div>
                <span className="badge badge-active">✓ Verified</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
