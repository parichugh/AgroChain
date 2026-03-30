import { useState } from "react";
import TopBar from "../../components/TopBar";
import { CROP_DATA, DISTRICTS } from "../../services/mockData";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";

export default function BuyInsurance() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ crop: "", season: "", district: "", landArea: "" });
  const [purchased, setPurchased] = useState(false);

  const selectedCrop = CROP_DATA[form.crop];
  const premium = selectedCrop ? Math.round(selectedCrop.basePremium * (parseFloat(form.landArea) || 1) * 0.8) : 0;
  const coverage = selectedCrop ? Math.round(selectedCrop.baseCoverage * (parseFloat(form.landArea) || 1)) : 0;

  const handlePurchase = () => {
    setPurchased(true);
  };

  const steps = [
    { num: 1, label: "Select Crop" },
    { num: 2, label: "Location" },
    { num: 3, label: "Review" },
    { num: 4, label: "Pay" },
  ];

  if (purchased) {
    return (
      <>
        <TopBar title="Insurance Purchased!" subtitle="Your crop is now protected" />
        <div className="app-content">
          <div className="card animate-fade-in-up" style={{ textAlign: "center", padding: "4rem 2rem" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(16,185,129,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", fontSize: "2rem" }}>
              ✅
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.5rem" }}>Policy Activated!</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "2rem", maxWidth: 400, margin: "0 auto 2rem" }}>
              Your {selectedCrop?.name} crop in <span style={{ textTransform: "capitalize" }}>{form.district}</span> is now protected with ₹{coverage.toLocaleString()} coverage. Smart contracts are monitoring weather data 24/7.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "2rem" }}>
              <div className="card" style={{ padding: "1rem 1.5rem", textAlign: "center" }}>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Premium Paid</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "var(--accent-400)", fontSize: "1.3rem" }}>₹{premium}</div>
              </div>
              <div className="card" style={{ padding: "1rem 1.5rem", textAlign: "center" }}>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Coverage</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "var(--primary-400)", fontSize: "1.3rem" }}>₹{coverage.toLocaleString()}</div>
              </div>
              <div className="card" style={{ padding: "1rem 1.5rem", textAlign: "center" }}>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Tx Hash</div>
                <div style={{ fontFamily: "monospace", fontSize: "0.75rem", color: "var(--primary-400)" }}>0x7a2f...e4b1</div>
              </div>
            </div>
            <button className="btn btn-primary" onClick={() => { setPurchased(false); setStep(1); setForm({ crop: "", season: "", district: "", landArea: "" }); }} id="buy-another-btn">
              Buy Another Policy
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <TopBar title="Buy Crop Insurance" subtitle="Get protected in minutes" />
      <div className="app-content">
        {/* Wizard Steps */}
        <div className="wizard-steps animate-fade-in">
          {steps.map((s, i) => (
            <div key={s.num} style={{ display: "flex", alignItems: "center" }}>
              <div className={`wizard-step ${step === s.num ? "active" : step > s.num ? "completed" : ""}`}>
                <div className="wizard-step-number">{step > s.num ? <Check size={16} /> : s.num}</div>
                <div className="wizard-step-label">{s.label}</div>
              </div>
              {i < steps.length - 1 && <div className={`wizard-connector ${step > s.num ? "completed" : ""}`}></div>}
            </div>
          ))}
        </div>

        <div className="card animate-fade-in-up" style={{ maxWidth: 700, margin: "0 auto" }}>
          {/* Step 1: Crop Selection */}
          {step === 1 && (
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "1.5rem" }}>Select Your Crop</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "0.75rem" }}>
                {Object.entries(CROP_DATA).map(([key, crop]) => (
                  <div
                    key={key}
                    onClick={() => setForm({ ...form, crop: key, season: crop.season })}
                    id={`crop-${key}`}
                    style={{
                      padding: "1.25rem",
                      borderRadius: "var(--radius-lg)",
                      border: `2px solid ${form.crop === key ? "var(--primary-500)" : "var(--border-subtle)"}`,
                      background: form.crop === key ? "rgba(16,185,129,0.08)" : "transparent",
                      cursor: "pointer",
                      textAlign: "center",
                      transition: "all 0.2s",
                    }}
                  >
                    <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{crop.emoji}</div>
                    <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{crop.name}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase" }}>{crop.season}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1.5rem" }}>
                <button className="btn btn-primary" onClick={() => form.crop && setStep(2)} disabled={!form.crop} id="step1-next">
                  Next <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {step === 2 && (
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "1.5rem" }}>Farm Location</h3>
              <div className="form-group">
                <label className="form-label">District</label>
                <select className="form-select" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} id="select-district">
                  <option value="">Select district...</option>
                  {Object.entries(DISTRICTS).map(([id, data]) => (
                    <option key={id} value={id}>{id.charAt(0).toUpperCase() + id.slice(1)} — {data.state}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Land Area (acres)</label>
                <input className="form-input" type="number" min="0.5" step="0.5" placeholder="e.g., 5" value={form.landArea} onChange={(e) => setForm({ ...form, landArea: e.target.value })} id="input-land-area" />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1.5rem" }}>
                <button className="btn btn-secondary" onClick={() => setStep(1)}><ArrowLeft size={16} /> Back</button>
                <button className="btn btn-primary" onClick={() => form.district && form.landArea && setStep(3)} disabled={!form.district || !form.landArea} id="step2-next">
                  Next <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "1.5rem" }}>Review Your Policy</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  { label: "Crop", value: `${selectedCrop?.emoji} ${selectedCrop?.name}` },
                  { label: "Season", value: form.season.toUpperCase() },
                  { label: "District", value: form.district.charAt(0).toUpperCase() + form.district.slice(1) },
                  { label: "Land Area", value: `${form.landArea} acres` },
                  { label: "Rainfall Threshold", value: "<20mm (drought trigger)" },
                  { label: "Premium", value: `₹${premium}`, highlight: "accent" },
                  { label: "Coverage Amount", value: `₹${coverage.toLocaleString()}`, highlight: "primary" },
                ].map((row, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "0.65rem 0", borderBottom: "1px solid var(--border-subtle)" }}>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>{row.label}</span>
                    <span style={{ fontWeight: 600, fontSize: "0.9rem", color: row.highlight === "primary" ? "var(--primary-400)" : row.highlight === "accent" ? "var(--accent-400)" : "var(--text-primary)" }}>{row.value}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1.5rem" }}>
                <button className="btn btn-secondary" onClick={() => setStep(2)}><ArrowLeft size={16} /> Back</button>
                <button className="btn btn-primary" onClick={() => setStep(4)} id="step3-next">
                  Proceed to Pay <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Payment */}
          {step === 4 && (
            <div style={{ textAlign: "center" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "0.5rem" }}>Pay Premium</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "2rem" }}>Complete payment via UPI</p>
              <div style={{ fontSize: "3rem", fontFamily: "var(--font-display)", fontWeight: 900, color: "var(--accent-400)", marginBottom: "0.5rem" }}>₹{premium}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "2rem" }}>One-time premium for {selectedCrop?.name} insurance</div>
              <div className="form-group" style={{ maxWidth: 350, margin: "0 auto" }}>
                <label className="form-label">UPI ID</label>
                <input className="form-input" placeholder="yourname@upi" defaultValue="harpreet@upi" id="input-upi-id" />
              </div>
              <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", marginTop: "1.5rem" }}>
                <button className="btn btn-secondary" onClick={() => setStep(3)}><ArrowLeft size={16} /> Back</button>
                <button className="btn btn-accent btn-lg" onClick={handlePurchase} id="btn-pay-now">
                  💳 Pay ₹{premium} Now
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
