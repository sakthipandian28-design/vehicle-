import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaPlus, FaTrash, FaCheck } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import { StatCard } from "../hooks/useStore";

const mths = ["jan","feb","mar","apr","may","jun"];
const mthLabels = ["Jan","Feb","Mar","Apr","May","Jun"];
const empty = { vehicle: "", name: "", driver: "", jan:"", feb:"", mar:"", apr:"", may:"", jun:"" };
const rowTotal = k => mths.reduce((s, m) => s + Number(k[m] || 0), 0);

export default function TotalKM() {
  const { kmData, addKm, deleteKm, vehicles, drivers } = useApp();
  const [form, setForm] = useState(empty);
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [flashId, setFlashId] = useState(null);

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const onVehicleChange = (no) => {
    const v = vehicles.find(v => v.no === no);
    setForm(f => ({ ...f, vehicle: no, name: v ? v.name : f.name, driver: v ? v.driver : f.driver }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    addKm(form);
    setFlashId(Date.now());
    setForm(empty);
    setShowModal(false);
    setTimeout(() => setFlashId(null), 1500);
  };

  const handleDelete = () => { deleteKm(deleteId); setDeleteId(null); };

  const grandTotal = kmData.reduce((s, k) => s + rowTotal(k), 0);
  const thisMonth  = kmData.reduce((s, k) => s + Number(k.jun || 0), 0);
  const avg        = kmData.length ? Math.round(grandTotal / kmData.length) : 0;

  const stats = [
    { label: "Total KM (All)",   value: grandTotal,   color: "#2563eb", icon: "🛣️" },
    { label: "This Month (Jun)", value: thisMonth,    color: "#16a34a", icon: "📅" },
    { label: "Avg per Vehicle",  value: avg,          color: "#ea580c", icon: "📊" },
    { label: "Total Vehicles",   value: kmData.length,color: "#7c3aed", icon: "🚛" },
  ];

  return (
    <div className="d-flex" style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ marginLeft: 240, flex: 1, padding: "24px 28px" }}>
        <Navbar />
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-bold mb-0">🛣️ Total KM Report</h5>
          <button className="btn btn-primary d-flex align-items-center gap-2" onClick={() => setShowModal(true)}>
            <FaPlus /> Add Record
          </button>
        </div>

        <div className="row g-3 mb-4">
          {stats.map((s, i) => <div key={i} className="col-6 col-md-3"><StatCard {...s} /></div>)}
        </div>

        <div className="card border-0 shadow-sm" style={{ borderRadius: 12 }}>
          <div className="card-header bg-white border-0 pt-3">
            <h6 className="fw-bold mb-0">Monthly KM Breakdown (2025)</h6>
          </div>
          <div className="table-responsive">
            <table className="table table-hover mb-0 align-middle">
              <thead className="table-light">
                <tr><th>Vehicle</th><th>Name</th><th>Driver</th>{mthLabels.map(m => <th key={m}>{m}</th>)}<th className="text-primary">Total</th><th>Action</th></tr>
              </thead>
              <tbody>
                {kmData.length === 0
                  ? <tr><td colSpan={11} className="text-center text-muted py-4">No records found</td></tr>
                  : kmData.map(k => (
                    <tr key={k.id} style={{ background: flashId === k.id ? "#dbeafe" : "", transition: "background 0.8s" }}>
                      <td><span className="badge bg-secondary">{k.vehicle}</span></td>
                      <td className="fw-semibold">{k.name}</td>
                      <td>{k.driver}</td>
                      {mths.map(m => <td key={m}>{k[m]}</td>)}
                      <td className="fw-bold text-primary">{rowTotal(k).toLocaleString()}</td>
                      <td><button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteId(k.id)}><FaTrash /></button></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow" style={{ borderRadius: 14 }}>
              <div className="modal-header border-0 pb-0">
                <h6 className="modal-title fw-bold">🛣️ Add KM Record</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-4">
                      <label className="form-label small fw-semibold">Vehicle No</label>
                      <select className="form-select" value={form.vehicle} onChange={e => onVehicleChange(e.target.value)} required>
                        <option value="">Select Vehicle</option>
                        {vehicles.map(v => <option key={v.id} value={v.no}>{v.no} — {v.name}</option>)}
                      </select>
                    </div>
                    <div className="col-4">
                      <label className="form-label small fw-semibold">Vehicle Name</label>
                      <input className="form-control" placeholder="Auto-filled" value={form.name} onChange={e => upd("name", e.target.value)} required />
                    </div>
                    <div className="col-4">
                      <label className="form-label small fw-semibold">Driver</label>
                      <select className="form-select" value={form.driver} onChange={e => upd("driver", e.target.value)} required>
                        <option value="">Select Driver</option>
                        {drivers.map(d => <option key={d.id}>{d.name}</option>)}
                      </select>
                    </div>
                    {mths.map((m, i) => (
                      <div key={m} className="col-4 col-md-2">
                        <label className="form-label small fw-semibold">{mthLabels[i]} KM</label>
                        <input className="form-control" type="number" placeholder="0" value={form[m]} onChange={e => upd(m, e.target.value)} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-light" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary d-flex align-items-center gap-2"><FaCheck /> Add Record</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered modal-sm">
            <div className="modal-content border-0 shadow text-center p-4" style={{ borderRadius: 14 }}>
              <div style={{ fontSize: 40 }}>🗑️</div>
              <h6 className="fw-bold mt-2">Delete Record?</h6>
              <p className="text-muted small">This action cannot be undone.</p>
              <div className="d-flex gap-2 justify-content-center">
                <button className="btn btn-light btn-sm" onClick={() => setDeleteId(null)}>Cancel</button>
                <button className="btn btn-danger btn-sm" onClick={handleDelete}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
