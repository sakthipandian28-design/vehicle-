import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaPlus, FaTrash, FaCheck } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import { StatCard } from "../hooks/useStore";
import FuelChart from "../components/FuelChart";

const months = ["July 2025","June 2025","May 2025","April 2025"];
const empty = { vehicle: "", driver: "", used: "", cost: "", month: "July 2025" };

export default function Fuel() {
  const { fuels, addFuel, deleteFuel, vehicles, drivers } = useApp();
  const [form, setForm] = useState(empty);
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [flashId, setFlashId] = useState(null);

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const onVehicleChange = (no) => {
    const v = vehicles.find(v => v.no === no);
    setForm(f => ({ ...f, vehicle: no, driver: v ? v.driver : f.driver }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    addFuel(form);
    setFlashId(Date.now());
    setForm(empty);
    setShowModal(false);
    setTimeout(() => setFlashId(null), 1500);
  };

  const handleDelete = () => { deleteFuel(deleteId); setDeleteId(null); };

  const totalUsed = fuels.reduce((s, f) => s + f.used, 0);
  const totalCost = fuels.reduce((s, f) => s + f.cost, 0);
  const avg = fuels.length ? Math.round(totalUsed / fuels.length) : 0;

  const stats = [
    { label: "Total Records",   value: fuels.length, color: "#2563eb", icon: "📋" },
    { label: "Total Fuel (L)",  value: totalUsed,    color: "#ea580c", icon: "⛽" },
    { label: "Total Cost (₹)",  value: totalCost,    color: "#dc2626", icon: "💸" },
    { label: "Avg per Vehicle", value: avg,          color: "#16a34a", icon: "📊" },
  ];

  return (
    <div className="d-flex" style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ marginLeft: 240, flex: 1, padding: "24px 28px" }}>
        <Navbar />
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-bold mb-0">⛽ Fuel Management</h5>
          <button className="btn btn-primary d-flex align-items-center gap-2" onClick={() => setShowModal(true)}>
            <FaPlus /> Add Fuel Record
          </button>
        </div>

        <div className="row g-3 mb-4">
          {stats.map((s, i) => <div key={i} className="col-6 col-md-3"><StatCard {...s} /></div>)}
        </div>

        <div className="row g-4">
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm" style={{ borderRadius: 12 }}>
              <div className="card-header bg-white border-0 pt-3">
                <h6 className="fw-bold mb-0">⛽ Fuel Records</h6>
              </div>
              <div className="table-responsive">
                <table className="table table-hover mb-0 align-middle">
                  <thead className="table-light">
                    <tr><th>#</th><th>Vehicle</th><th>Driver</th><th>Fuel Used</th><th>Cost</th><th>Month</th><th>Action</th></tr>
                  </thead>
                  <tbody>
                    {fuels.length === 0
                      ? <tr><td colSpan={7} className="text-center text-muted py-4">No records</td></tr>
                      : fuels.map((f, i) => (
                        <tr key={f.id} style={{ background: flashId === f.id ? "#dbeafe" : "", transition: "background 0.8s" }}>
                          <td className="text-muted small">{i + 1}</td>
                          <td><span className="badge bg-secondary">{f.vehicle}</span></td>
                          <td className="fw-semibold">{f.driver}</td>
                          <td className="text-warning fw-semibold">{f.used} L</td>
                          <td className="text-success fw-semibold">₹{f.cost.toLocaleString()}</td>
                          <td>{f.month}</td>
                          <td><button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteId(f.id)}><FaTrash /></button></td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="col-lg-5"><FuelChart /></div>
        </div>
      </div>

      {showModal && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow" style={{ borderRadius: 14 }}>
              <div className="modal-header border-0 pb-0">
                <h6 className="modal-title fw-bold">⛽ Add Fuel Record</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Vehicle No</label>
                      <select className="form-select" value={form.vehicle} onChange={e => onVehicleChange(e.target.value)} required>
                        <option value="">Select Vehicle</option>
                        {vehicles.map(v => <option key={v.id} value={v.no}>{v.no}</option>)}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Driver</label>
                      <select className="form-select" value={form.driver} onChange={e => upd("driver", e.target.value)} required>
                        <option value="">Select Driver</option>
                        {drivers.map(d => <option key={d.id}>{d.name}</option>)}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Fuel Used (L)</label>
                      <input className="form-control" type="number" placeholder="120" value={form.used} onChange={e => upd("used", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Cost (₹)</label>
                      <input className="form-control" type="number" placeholder="9600" value={form.cost} onChange={e => upd("cost", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Month</label>
                      <select className="form-select" value={form.month} onChange={e => upd("month", e.target.value)}>
                        {months.map(m => <option key={m}>{m}</option>)}
                      </select>
                    </div>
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
