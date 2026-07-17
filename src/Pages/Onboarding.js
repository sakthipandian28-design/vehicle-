import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const steps = ["Customer Info", "Vehicle Details", "Driver Assign", "Document Upload", "Confirmation"];

function Onboarding() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    customerName: "", phone: "", city: "", district: "",
    vehicleNo: "", vehicleName: "", vehicleType: "",
    driverName: "", driverPhone: "", licenseNo: "",
  });

  const districts = ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem", "Tirunelveli", "Erode", "Vellore", "Thanjavur", "Dindigul"];

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const renderStep = () => {
    if (step === 0) return (
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label fw-semibold">Customer Name</label>
          <input className="form-control" placeholder="e.g. Murugan Logistics" value={form.customerName} onChange={e => update("customerName", e.target.value)} />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">Phone Number</label>
          <input className="form-control" placeholder="9876543210" value={form.phone} onChange={e => update("phone", e.target.value)} />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">City</label>
          <input className="form-control" placeholder="City" value={form.city} onChange={e => update("city", e.target.value)} />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold">District</label>
          <select className="form-select" value={form.district} onChange={e => update("district", e.target.value)}>
            <option value="">Select District</option>
            {districts.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>
    );
    if (step === 1) return (
      <div className="row g-3">
        <div className="col-md-4">
          <label className="form-label fw-semibold">Vehicle Number</label>
          <input className="form-control" placeholder="TN38AB1234" value={form.vehicleNo} onChange={e => update("vehicleNo", e.target.value)} />
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold">Vehicle Name</label>
          <input className="form-control" placeholder="Tata Ace" value={form.vehicleName} onChange={e => update("vehicleName", e.target.value)} />
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold">Vehicle Type</label>
          <select className="form-select" value={form.vehicleType} onChange={e => update("vehicleType", e.target.value)}>
            <option value="">Select Type</option>
            {["Mini Truck", "Heavy Truck", "Pickup", "Van", "Medium Truck"].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
    );
    if (step === 2) return (
      <div className="row g-3">
        <div className="col-md-4">
          <label className="form-label fw-semibold">Driver Name</label>
          <input className="form-control" placeholder="Driver Name" value={form.driverName} onChange={e => update("driverName", e.target.value)} />
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold">Driver Phone</label>
          <input className="form-control" placeholder="9876543210" value={form.driverPhone} onChange={e => update("driverPhone", e.target.value)} />
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold">License Number</label>
          <input className="form-control" placeholder="TN-38-2020-0012345" value={form.licenseNo} onChange={e => update("licenseNo", e.target.value)} />
        </div>
      </div>
    );
    if (step === 3) return (
      <div className="row g-3">
        {["RC Book", "Insurance", "Pollution Certificate", "Driver License"].map(doc => (
          <div key={doc} className="col-md-6">
            <label className="form-label fw-semibold">{doc}</label>
            <input className="form-control" type="file" />
          </div>
        ))}
      </div>
    );
    if (step === 4) return (
      <div className="text-center py-4">
        <div style={{ fontSize: 60 }}>✅</div>
        <h5 className="fw-bold mt-3 text-success">Onboarding Complete!</h5>
        <p className="text-muted">Customer <strong>{form.customerName || "N/A"}</strong> has been successfully onboarded.</p>
        <div className="card border-0 bg-light p-3 text-start mt-3" style={{ borderRadius: 10 }}>
          <div className="row g-2 small">
            <div className="col-6"><strong>Customer:</strong> {form.customerName}</div>
            <div className="col-6"><strong>Phone:</strong> {form.phone}</div>
            <div className="col-6"><strong>District:</strong> {form.district}</div>
            <div className="col-6"><strong>Vehicle:</strong> {form.vehicleNo}</div>
            <div className="col-6"><strong>Driver:</strong> {form.driverName}</div>
            <div className="col-6"><strong>License:</strong> {form.licenseNo}</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="d-flex" style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ marginLeft: 240, flex: 1, padding: "24px 28px" }}>
        <Navbar />
        <h5 className="fw-bold mb-4">🚀 Onboarding Process</h5>

        <div className="d-flex justify-content-between mb-4">
          {steps.map((s, i) => (
            <div key={i} className="d-flex flex-column align-items-center flex-fill">
              <div className={`rounded-circle d-flex align-items-center justify-content-center fw-bold mb-1`}
                style={{ width: 36, height: 36, background: i <= step ? "#2563eb" : "#e2e8f0", color: i <= step ? "white" : "#94a3b8", fontSize: 14 }}>
                {i + 1}
              </div>
              <small className={`text-center ${i === step ? "text-primary fw-semibold" : "text-muted"}`} style={{ fontSize: 11 }}>{s}</small>
              {i < steps.length - 1 && <div style={{ position: "absolute" }} />}
            </div>
          ))}
        </div>

        <div className="card border-0 shadow-sm p-4" style={{ borderRadius: 12 }}>
          <h6 className="fw-bold mb-4 text-primary">Step {step + 1}: {steps[step]}</h6>
          {renderStep()}
          <div className="d-flex justify-content-between mt-4">
            <button className="btn btn-outline-secondary" disabled={step === 0} onClick={() => setStep(s => s - 1)}>← Back</button>
            {step < steps.length - 1
              ? <button className="btn btn-primary" onClick={() => setStep(s => s + 1)}>Next →</button>
              : <button className="btn btn-success" onClick={() => setStep(0)}>Start New</button>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

export default Onboarding;
