import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaPlus, FaSearch, FaTrash, FaRoute, FaTruck, FaCalendarAlt, FaTachometerAlt } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import { StatCard } from "../hooks/useStore";

const empty = { vehicle: "", driver: "", from: "", to: "", km: "", fuel: "", date: "", status: "Completed" };
const statusColor = { Completed: "success", "In Transit": "warning", Cancelled: "danger" };

export default function TravelReportPage() {
  const { trips, addTrip, deleteTrip, drivers, vehicles } = useApp();
  const [form, setForm] = useState(empty);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [flashId, setFlashId] = useState(null);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // when vehicle selected, auto-fill driver
  const onVehicleChange = (no) => {
    const v = vehicles.find(v => v.no === no);
    setForm(f => ({ ...f, vehicle: no, driver: v ? v.driver : f.driver }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    addTrip(form);
    setFlashId(trips.length > 0 ? trips[0].id + 1 : 1);
    setForm(empty);
    setShowForm(false);
    setTimeout(() => setFlashId(null), 1500);
  };

  const filtered = trips.filter(t => {
    const match = [t.vehicle, t.driver, t.from, t.to].some(v => v.toLowerCase().includes(search.toLowerCase()));
    return match && (filterStatus === "All" || t.status === filterStatus);
  });

  const totalKM   = filtered.reduce((s, t) => s + t.km, 0);
  const totalFuel = filtered.reduce((s, t) => s + t.fuel, 0);
  const inTransit = filtered.filter(t => t.status === "In Transit").length;

  const stats = [
    { label: "Total Trips",   value: filtered.length, color: "#2563eb", icon: <FaRoute /> },
    { label: "Total KM",      value: totalKM,         color: "#16a34a", icon: <FaTachometerAlt /> },
    { label: "Fuel Used (L)", value: totalFuel,       color: "#ea580c", icon: <FaTruck /> },
    { label: "In Transit",    value: inTransit,       color: "#7c3aed", icon: <FaCalendarAlt /> },
  ];

  return (
    <div className="d-flex" style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ marginLeft: 240, flex: 1, padding: "24px 28px" }}>
        <Navbar />
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h5 className="fw-bold mb-0">🛣️ Travel Report</h5>
            <small className="text-muted">Real-time trip tracking — Tamil Nadu Fleet</small>
          </div>
          <button className="btn btn-primary d-flex align-items-center gap-2" onClick={() => setShowForm(s => !s)}>
            <FaPlus /> {showForm ? "Cancel" : "Add Trip"}
          </button>
        </div>

        <div className="row g-3 mb-4">
          {stats.map((s, i) => <div key={i} className="col-6 col-md-3"><StatCard {...s} /></div>)}
        </div>

        {showForm && (
          <div className="card border-0 shadow-sm mb-4 p-4" style={{ borderRadius: 12, borderLeft: "4px solid #2563eb" }}>
            <h6 className="fw-bold mb-3 text-primary">➕ Add New Trip</h6>
            <form onSubmit={handleAdd}>
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label fw-semibold small">Vehicle No</label>
                  <select className="form-select form-select-sm" value={form.vehicle} onChange={e => onVehicleChange(e.target.value)} required>
                    <option value="">Select Vehicle</option>
                    {vehicles.map(v => <option key={v.id} value={v.no}>{v.no} — {v.name}</option>)}
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold small">Driver</label>
                  <select className="form-select form-select-sm" value={form.driver} onChange={e => update("driver", e.target.value)} required>
                    <option value="">Select Driver</option>
                    {drivers.map(d => <option key={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div className="col-md-2">
                  <label className="form-label fw-semibold small">From</label>
                  <input className="form-control form-control-sm" placeholder="City" value={form.from} onChange={e => update("from", e.target.value)} required />
                </div>
                <div className="col-md-2">
                  <label className="form-label fw-semibold small">To</label>
                  <input className="form-control form-control-sm" placeholder="City" value={form.to} onChange={e => update("to", e.target.value)} required />
                </div>
                <div className="col-md-1">
                  <label className="form-label fw-semibold small">KM</label>
                  <input className="form-control form-control-sm" type="number" value={form.km} onChange={e => update("km", e.target.value)} required />
                </div>
                <div className="col-md-1">
                  <label className="form-label fw-semibold small">Fuel(L)</label>
                  <input className="form-control form-control-sm" type="number" value={form.fuel} onChange={e => update("fuel", e.target.value)} required />
                </div>
                <div className="col-md-2">
                  <label className="form-label fw-semibold small">Date</label>
                  <input className="form-control form-control-sm" type="date" value={form.date} onChange={e => update("date", e.target.value)} required />
                </div>
                <div className="col-md-2">
                  <label className="form-label fw-semibold small">Status</label>
                  <select className="form-select form-select-sm" value={form.status} onChange={e => update("status", e.target.value)}>
                    <option>Completed</option><option>In Transit</option><option>Cancelled</option>
                  </select>
                </div>
                <div className="col-md-2 d-flex align-items-end">
                  <button className="btn btn-primary btn-sm w-100" type="submit">Add Trip</button>
                </div>
              </div>
            </form>
          </div>
        )}

        <div className="card border-0 shadow-sm" style={{ borderRadius: 12 }}>
          <div className="card-header bg-white border-0 pt-3 pb-2 d-flex flex-wrap gap-2 align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-2 bg-light px-3 py-1 rounded-pill">
              <FaSearch className="text-muted" size={13} />
              <input className="border-0 bg-transparent small" placeholder="Search vehicle, driver, city..."
                value={search} onChange={e => setSearch(e.target.value)} style={{ outline: "none", width: 210 }} />
            </div>
            <div className="d-flex gap-2">
              {["All","Completed","In Transit","Cancelled"].map(s => (
                <button key={s} onClick={() => setFilterStatus(s)}
                  className={`btn btn-sm ${filterStatus === s ? "btn-primary" : "btn-outline-secondary"}`}
                  style={{ borderRadius: 20 }}>{s}</button>
              ))}
            </div>
          </div>
          <div className="table-responsive">
            <table className="table table-hover mb-0 align-middle">
              <thead className="table-light">
                <tr><th>#</th><th>Vehicle</th><th>Driver</th><th>From → To</th><th>Distance</th><th>Fuel</th><th>Date</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0
                  ? <tr><td colSpan={9} className="text-center text-muted py-4">No trips found</td></tr>
                  : filtered.map((t, i) => (
                    <tr key={t.id} style={{ background: flashId === t.id ? "#dbeafe" : "", transition: "background 0.8s" }}>
                      <td className="text-muted small">{i + 1}</td>
                      <td><span className="badge bg-dark">{t.vehicle}</span></td>
                      <td className="fw-semibold">{t.driver}</td>
                      <td>{t.from} <span className="text-primary">→</span> {t.to}</td>
                      <td className="fw-bold text-primary">{t.km} KM</td>
                      <td className="text-warning fw-semibold">{t.fuel} L</td>
                      <td className="text-muted small">{t.date}</td>
                      <td><span className={`badge bg-${statusColor[t.status]}`}>{t.status}</span></td>
                      <td><button className="btn btn-sm btn-outline-danger" onClick={() => deleteTrip(t.id)}><FaTrash /></button></td>
                    </tr>
                  ))}
              </tbody>
              {filtered.length > 0 && (
                <tfoot className="table-light">
                  <tr>
                    <td colSpan={4} className="fw-bold text-end">Total:</td>
                    <td className="fw-bold text-primary">{totalKM.toLocaleString()} KM</td>
                    <td className="fw-bold text-warning">{totalFuel} L</td>
                    <td colSpan={3}></td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
