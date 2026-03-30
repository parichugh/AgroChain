import { useState, useEffect } from "react";
import TopBar from "../../components/TopBar";
import { MOCK_FARMERS, MOCK_POLICIES, MOCK_PAYOUTS } from "../../services/mockData";
import { Users, FileText, CreditCard, TrendingUp, AlertTriangle, Shield } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function AdminDashboard() {
  const stats = {
    totalFarmers: MOCK_FARMERS.length,
    totalPolicies: MOCK_POLICIES.length,
    activePolicies: MOCK_POLICIES.filter(p => p.status === "active").length,
    triggeredPolicies: MOCK_POLICIES.filter(p => p.status === "triggered").length,
    totalPremium: MOCK_POLICIES.reduce((a, p) => a + p.premium, 0),
    totalPayout: MOCK_PAYOUTS.reduce((a, p) => a + p.amount, 0),
  };

  const cropData = [
    { name: "Wheat", policies: 2, premium: 450, color: "#fbbf24" },
    { name: "Rice", policies: 2, premium: 650, color: "#34d399" },
    { name: "Soybean", policies: 1, premium: 150, color: "#60a5fa" },
    { name: "Cotton", policies: 1, premium: 400, color: "#f87171" },
  ];

  const monthlyData = [
    { month: "Jan", policies: 3, payouts: 0 },
    { month: "Feb", policies: 5, payouts: 1 },
    { month: "Mar", policies: 6, payouts: 1 },
  ];

  const RADIAN = Math.PI / 180;

  return (
    <>
      <TopBar title="Admin Dashboard" subtitle="AgroChain Platform Overview" />
      <div className="app-content">
        {/* Stats */}
        <div className="stat-grid stagger-children">
          <div className="stat-card animate-fade-in-up">
            <div className="stat-icon green"><Users size={22} /></div>
            <div className="stat-value">{stats.totalFarmers}</div>
            <div className="stat-label">Registered Farmers</div>
            <div className="stat-change up">↑ 12% this month</div>
          </div>
          <div className="stat-card animate-fade-in-up">
            <div className="stat-icon blue"><FileText size={22} /></div>
            <div className="stat-value">{stats.totalPolicies}</div>
            <div className="stat-label">Total Policies</div>
            <div className="stat-change up">{stats.activePolicies} active</div>
          </div>
          <div className="stat-card accent animate-fade-in-up">
            <div className="stat-icon gold"><TrendingUp size={22} /></div>
            <div className="stat-value">₹{stats.totalPremium.toLocaleString()}</div>
            <div className="stat-label">Premium Collected</div>
          </div>
          <div className="stat-card danger animate-fade-in-up">
            <div className="stat-icon red"><CreditCard size={22} /></div>
            <div className="stat-value">₹{stats.totalPayout.toLocaleString()}</div>
            <div className="stat-label">Payouts Disbursed</div>
            <div className="stat-change down">{stats.triggeredPolicies} triggered</div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid-2">
          <div className="card animate-fade-in-up">
            <div className="card-header">
              <div className="card-title">Monthly Activity</div>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid rgba(148,163,184,0.2)", borderRadius: 8, color: "#f1f5f9" }} />
                  <Bar dataKey="policies" fill="#10b981" radius={[4, 4, 0, 0]} name="Policies" />
                  <Bar dataKey="payouts" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Payouts" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card animate-fade-in-up">
            <div className="card-header">
              <div className="card-title">Policies by Crop</div>
            </div>
            <div className="chart-container" style={{ display: "flex", alignItems: "center" }}>
              <ResponsiveContainer width="60%" height="100%">
                <PieChart>
                  <Pie data={cropData} dataKey="policies" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={50}>
                    {cropData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid rgba(148,163,184,0.2)", borderRadius: 8, color: "#f1f5f9" }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ flex: 1 }}>
                {cropData.map((c, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: c.color }}></div>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{c.name}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginLeft: "auto" }}>{c.policies}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Policies Table */}
        <div className="card animate-fade-in-up" style={{ marginTop: "1.5rem" }}>
          <div className="card-header">
            <div className="card-title">Recent Policies</div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Farmer</th>
                <th>Crop</th>
                <th>District</th>
                <th>Premium</th>
                <th>Coverage</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_POLICIES.map((p) => {
                const farmer = MOCK_FARMERS.find(f => f._id === p.farmerId);
                return (
                  <tr key={p._id}>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{farmer?.name || "—"}</td>
                    <td style={{ textTransform: "capitalize" }}>{p.crop}</td>
                    <td style={{ textTransform: "capitalize" }}>{p.district}</td>
                    <td>₹{p.premium}</td>
                    <td>₹{p.coverageAmount.toLocaleString()}</td>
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
