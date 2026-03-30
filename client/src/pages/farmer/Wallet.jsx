import TopBar from "../../components/TopBar";
import { ArrowDownLeft, ArrowUpRight, Copy } from "lucide-react";

export default function FarmerWallet() {
  const balance = 22000;
  const transactions = [
    { id: 1, type: "credit", title: "Payout — Rice Insurance", subtitle: "Policy triggered: rainfall < 35mm • patiala", amount: 22000, date: "Mar 20, 2026", txHash: "0xabc...def456" },
    { id: 2, type: "debit", title: "Premium Payment — Wheat", subtitle: "Policy #policy_0 • ludhiana", amount: 200, date: "Jan 15, 2026", txHash: "0x123...789abc" },
    { id: 3, type: "debit", title: "Premium Payment — Rice", subtitle: "Policy #policy_4 • patiala", amount: 300, date: "Jan 10, 2026", txHash: "0xdef...456789" },
  ];

  return (
    <>
      <TopBar title="Wallet" subtitle="Your transactions and balance" />
      <div className="app-content">
        {/* Balance Card */}
        <div className="card animate-fade-in-up" style={{ textAlign: "center", padding: "3rem 2rem", marginBottom: "1.5rem", background: "linear-gradient(135deg, rgba(16,185,129,0.08), rgba(59,130,246,0.04))" }}>
          <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "0.25rem" }}>Available Balance</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "3.5rem", fontWeight: 900, color: "var(--primary-400)", marginBottom: "0.5rem" }}>
            ₹{balance.toLocaleString()}
          </div>
          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "1.5rem" }}>Connected UPI: harpreet@upi</div>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
            <button className="btn btn-primary" id="btn-withdraw">💳 Withdraw to UPI</button>
            <button className="btn btn-secondary" id="btn-tx-history">📋 Full History</button>
          </div>
        </div>

        {/* Transactions */}
        <div className="card animate-fade-in-up">
          <div className="card-header">
            <div className="card-title">Transaction History</div>
          </div>
          <div className="transaction-list">
            {transactions.map((tx) => (
              <div key={tx.id} className="transaction-item">
                <div className={`transaction-icon ${tx.type}`}>
                  {tx.type === "credit" ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                </div>
                <div className="transaction-details">
                  <div className="transaction-title">{tx.title}</div>
                  <div className="transaction-subtitle">{tx.subtitle}</div>
                  <div className="transaction-subtitle" style={{ display: "flex", alignItems: "center", gap: "0.25rem", marginTop: "0.25rem" }}>
                    🔗 {tx.txHash} <Copy size={10} style={{ cursor: "pointer", color: "var(--primary-400)" }} />
                  </div>
                </div>
                <div>
                  <div className={`transaction-amount ${tx.type}`}>
                    {tx.type === "credit" ? "+" : "-"}₹{tx.amount.toLocaleString()}
                  </div>
                  <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", textAlign: "right" }}>{tx.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
