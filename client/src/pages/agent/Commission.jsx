import TopBar from "../../components/TopBar";
import { MOCK_POLICIES, MOCK_FARMERS } from "../../services/mockData";
import { Wallet, TrendingUp } from "lucide-react";

export default function Commission() {
  const commissionRate = 0.15;
  const policyCommissions = MOCK_POLICIES.map(p => {
    const farmer = MOCK_FARMERS.find(f => f._id === p.farmerId);
    return {
      farmer: farmer?.name || "Unknown",
      crop: p.crop,
      premium: p.premium,
      commission: Math.round(p.premium * commissionRate),
      date: p.createdAt,
      status: "paid",
    };
  });

  const totalCommission = policyCommissions.reduce((a, c) => a + c.commission, 0);
  const thisMonthCommission = Math.round(totalCommission * 0.4);

  return (
    <>
      <TopBar title="Commission Tracker" subtitle="Your earnings from farmer onboarding and policy sales" />
      <div className="app-content">
        <div className="stat-grid stagger-children" style={{ marginBottom: "1.5rem" }}>
          <div className="stat-card animate-fade-in-up">
            <div className="stat-icon gold"><Wallet size={22} /></div>
            <div className="stat-value">₹{totalCommission}</div>
            <div className="stat-label">Total Commission</div>
          </div>
          <div className="stat-card animate-fade-in-up">
            <div className="stat-icon green"><TrendingUp size={22} /></div>
            <div className="stat-value">₹{thisMonthCommission}</div>
            <div className="stat-label">This Month</div>
          </div>
          <div className="stat-card animate-fade-in-up">
            <div className="stat-icon blue">📊</div>
            <div className="stat-value">{commissionRate * 100}%</div>
            <div className="stat-label">Commission Rate</div>
          </div>
        </div>

        <div className="card animate-fade-in-up">
          <div className="card-header">
            <div className="card-title">Commission Breakdown</div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Farmer</th>
                <th>Crop</th>
                <th>Premium</th>
                <th>Commission (15%)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {policyCommissions.map((c, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{c.farmer}</td>
                  <td style={{ textTransform: "capitalize" }}>{c.crop}</td>
                  <td>₹{c.premium}</td>
                  <td style={{ fontWeight: 700, color: "var(--accent-400)" }}>₹{c.commission}</td>
                  <td><span className="badge badge-active">✓ Paid</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
