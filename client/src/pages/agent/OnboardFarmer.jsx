import { useState } from "react";
import TopBar from "../../components/TopBar";
import { DISTRICTS } from "../../services/mockData";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";

export default function OnboardFarmer() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", aadhaar: "", phone: "", district: "", state: "", landArea: "", upiId: "", language: "hi",
  });

  const updateForm = (key, value) => setForm({ ...form, [key]: value });

  if (submitted) {
    return (
      <>
        <TopBar title="Farmer Registered!" subtitle="New farmer onboarded successfully" />
        <div className="app-content">
          <div className="card animate-fade-in-up" style={{ textAlign: "center", padding: "4rem 2rem" }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎉</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, marginBottom: "0.5rem" }}>Farmer Registered Successfully!</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
              {form.name} has been onboarded. KYC verification is pending.
            </p>
            <button className="btn btn-primary" onClick={() => { setSubmitted(false); setStep(1); setForm({ name: "", aadhaar: "", phone: "", district: "", state: "", landArea: "", upiId: "", language: "hi" }); }} id="onboard-another-btn">
              Onboard Another Farmer
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <TopBar title="Onboard New Farmer" subtitle="Register a farmer for AgroChain insurance" />
      <div className="app-content">
        {/* Steps */}
        <div className="wizard-steps animate-fade-in">
          {[{ num: 1, label: "Identity" }, { num: 2, label: "Farm Details" }, { num: 3, label: "Review" }].map((s, i, arr) => (
            <div key={s.num} style={{ display: "flex", alignItems: "center" }}>
              <div className={`wizard-step ${step === s.num ? "active" : step > s.num ? "completed" : ""}`}>
                <div className="wizard-step-number">{step > s.num ? <Check size={16} /> : s.num}</div>
                <div className="wizard-step-label">{s.label}</div>
              </div>
              {i < arr.length - 1 && <div className={`wizard-connector ${step > s.num ? "completed" : ""}`}></div>}
            </div>
          ))}
        </div>

        <div className="card animate-fade-in-up" style={{ maxWidth: 600, margin: "0 auto" }}>
          {step === 1 && (
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "1.5rem" }}>Farmer Identity</h3>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="e.g., Harpreet Singh" value={form.name} onChange={(e) => updateForm("name", e.target.value)} id="onboard-name" />
              </div>
              <div className="form-group">
                <label className="form-label">Aadhaar Number</label>
                <input className="form-input" placeholder="XXXX-XXXX-XXXX" value={form.aadhaar} onChange={(e) => updateForm("aadhaar", e.target.value)} id="onboard-aadhaar" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input className="form-input" placeholder="+91-XXXXX-XXXXX" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} id="onboard-phone" />
              </div>
              <div className="form-group">
                <label className="form-label">Preferred Language</label>
                <select className="form-select" value={form.language} onChange={(e) => updateForm("language", e.target.value)} id="onboard-language">
                  <option value="en">English</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                  <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
                </select>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button className="btn btn-primary" onClick={() => form.name && form.aadhaar && setStep(2)} id="onboard-step1-next">
                  Next <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "1.5rem" }}>Farm Details</h3>
              <div className="form-group">
                <label className="form-label">District</label>
                <select className="form-select" value={form.district} onChange={(e) => { const d = DISTRICTS[e.target.value]; updateForm("district", e.target.value); if (d) updateForm("state", d.state); }} id="onboard-district">
                  <option value="">Select district...</option>
                  {Object.entries(DISTRICTS).map(([id, data]) => (
                    <option key={id} value={id}>{id.charAt(0).toUpperCase() + id.slice(1)} — {data.state}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Land Area (acres)</label>
                <input className="form-input" type="number" placeholder="e.g., 5" value={form.landArea} onChange={(e) => updateForm("landArea", e.target.value)} id="onboard-land" />
              </div>
              <div className="form-group">
                <label className="form-label">UPI ID</label>
                <input className="form-input" placeholder="name@upi" value={form.upiId} onChange={(e) => updateForm("upiId", e.target.value)} id="onboard-upi" />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <button className="btn btn-secondary" onClick={() => setStep(1)}><ArrowLeft size={16} /> Back</button>
                <button className="btn btn-primary" onClick={() => form.district && setStep(3)} id="onboard-step2-next">
                  Next <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "1.5rem" }}>Review & Submit</h3>
              {Object.entries({ Name: form.name, Aadhaar: form.aadhaar, Phone: form.phone, District: form.district, "Land Area": `${form.landArea} acres`, UPI: form.upiId, Language: form.language === "hi" ? "Hindi" : form.language === "pa" ? "Punjabi" : "English" }).map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "0.6rem 0", borderBottom: "1px solid var(--border-subtle)" }}>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>{k}</span>
                  <span style={{ fontWeight: 600, textTransform: k === "District" ? "capitalize" : "none" }}>{v}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1.5rem" }}>
                <button className="btn btn-secondary" onClick={() => setStep(2)}><ArrowLeft size={16} /> Back</button>
                <button className="btn btn-primary" onClick={() => setSubmitted(true)} id="onboard-submit-btn">
                  ✅ Register Farmer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
