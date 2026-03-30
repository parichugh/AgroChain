import TopBar from "../../components/TopBar";
import { MOCK_PAYOUTS, MOCK_FARMERS } from "../../services/mockData";
import { ArrowDownLeft } from "lucide-react";

export default function AdminPayouts() {
  const payouts = MOCK_PAYOUTS;

  return (
    <>
      <TopBar title="Payouts" subtitle="All automatic payouts triggered by smart contracts" />
      <div className="app-content">
        <div className="stat-grid stagger-children" style={{ marginBottom: "1.5rem" }}>
          <div className="stat-card animate-fade-in-up">
            <div className="stat-icon green"><ArrowDownLeft size={22} /></div>
            <div className="stat-value">{payouts.length}</div>
            <div className="stat-label">Total Payouts</div>
          </div>
          <div className="stat-card accent animate-fade-in-up">
            <div className="stat-icon gold">💰</div>
            <div className="stat-value">₹{payouts.reduce((a, p) => a + p.amount, 0).toLocaleString()}</div>
            <div className="stat-label">Total Disbursed</div>
          </div>
          <div className="stat-card animate-fade-in-up">
            <div className="stat-icon blue">⚡</div>
            <div className="stat-value">&lt;5s</div>
            <div className="stat-label">Avg Payout Speed</div>
          </div>
        </div>

        <div className="card animate-fade-in-up">
          <div className="card-header">
            <div className="card-title">Payout Log</div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Farmer</th>
                <th>Amount</th>
                <th>Trigger Reason</th>
                <th>Trigger Value</th>
                <th>Threshold</th>
                <th>Method</th>
                <th>Status</th>
                <th>Tx Hash</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((p) => {
                const farmer = MOCK_FARMERS.find(f => f._id === p.farmerId);
                return (
                  <tr key={p._id}>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{farmer?.name || "—"}</td>
                    <td style={{ fontWeight: 700, color: "var(--primary-400)" }}>₹{p.amount.toLocaleString()}</td>
                    <td style={{ fontSize: "0.8rem" }}>{p.triggerReason.replace(/_/g, " ")}</td>
                    <td>{p.triggerValue}mm</td>
                    <td>&lt;{p.threshold}mm</td>
                    <td style={{ textTransform: "uppercase" }}>{p.method}</td>
                    <td><span className="badge badge-active">✓ {p.status}</span></td>
                    <td style={{ fontFamily: "monospace", fontSize: "0.7rem" }}>{p.txHash}</td>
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
