import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaPlus, FaEdit, FaTrash, FaSearch, FaTimes, FaCheck } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import { StatCard } from "../hooks/useStore";

const empty = { name: "", vehicle: "", phone: "", license: "", route: "", status: "Active" };
const statuses = ["Active", "Leave", "Inactive"];
const badgeColor = { Active: "success", Leave: "warning", Inactive: "danger" };

export default function DriversPage() {
  const { drivers, addDriver, updateDriver, deleteDriver } = useApp();
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [deleteId, setDeleteId] = useState(null);
  const [flashId, setFlashId] = useState(null);

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const openAdd = () => { setForm(empty); setEditId(null); setShowModal(true); };
  const openEdit = (d) => { setForm({ name: d.name, vehicle: d.vehicle, phone: d.phone, license: d.license, route: d.route, status: d.status }); setEditId(d.id); setShowModal(true); };

  const handleSave = (e) => {
    e.preventDefault();
    if (editId) {
      updateDriver(editId, form);
      setFlashId(editId);
    } else {
      const d = addDriver(form);
      setFlashId(d.id);
    }
    setShowModal(false);
    setTimeout(() => setFlashId(null), 1500);
  };

  const handleDelete = () => { deleteDriver(deleteId); setDeleteId(null); };

  const filtered = drivers.filter(d => {
    const q = search.toLowerCase();
    return [d.name, d.vehicle, d.phone, d.route].some(x => x.toLowerCase().includes(q))
      && (filterStatus === "All" || d.status === filterStatus);
  });

  const stats = [
    { label: "Total Drivers",  value: drivers.length, color: "#2563eb", icon: "🧑✈️" },
    { label: "Active",         value: drivers.filter(d => d.status === "Active").length,   color: "#16a34a", icon: "✅" },
    { label: "On Leave",       value: drivers.filter(d => d.status === "Leave").length,    color: "#ea580c", icon: "🏖️" },
    { label: "Inactive",       value: drivers.filter(d => d.status === "Inactive").length, color: "#dc2626", icon: "❌" },
  ];

  return (
    <div className="d-flex" style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ marginLeft: 240, flex: 1, padding: "24px 28px" }}>
        <Navbar />

        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h5 className="fw-bold mb-0">🧑✈️ Drivers</h5>
            <small className="text-muted">{drivers.length} drivers registered</small>
          </div>
          <button className="btn btn-primary d-flex align-items-center gap-2" onClick={openAdd}>
            <FaPlus /> Add Driver
          </button>
        </div>

        <div className="row g-3 mb-4">
          {stats.map((s, i) => <div key={i} className="col-6 col-md-3"><StatCard {...s} /></div>)}
        </div>

        <div className="card border-0 shadow-sm" style={{ borderRadius: 12 }}>
          <div className="card-header bg-white border-0 d-flex flex-wrap gap-2 align-items-center justify-content-between pt-3 pb-2">
            <div className="d-flex align-items-center gap-2 bg-light px-3 py-1 rounded-pill">
              <FaSearch className="text-muted" size={13} />
              <input className="border-0 bg-transparent small" placeholder="Search name, vehicle, route..."
                value={search} onChange={e => setSearch(e.target.value)} style={{ outline: "none", width: 210 }} />
              {search && <FaTimes className="text-muted" style={{ cursor: "pointer" }} onClick={() => setSearch("")} size={12} />}
            </div>
            <div className="d-flex gap-2">
              {["All", ...statuses].map(s => (
                <button key={s} onClick={() => setFilterStatus(s)}
                  className={`btn btn-sm ${filterStatus === s ? "btn-primary" : "btn-outline-secondary"}`}
                  style={{ borderRadius: 20 }}>{s}</button>
              ))}
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover mb-0 align-middle">
              <thead className="table-dark">
                <tr><th>#</th><th>Driver Name</th><th>Vehicle No</th><th>Phone</th><th>License No</th><th>Route</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0
                  ? <tr><td colSpan={8} className="text-center text-muted py-4">No drivers found</td></tr>
                  : filtered.map((d, i) => (
                    <tr key={d.id} style={{ background: flashId === d.id ? "#dbeafe" : "", transition: "background 0.8s" }}>
                      <td className="text-muted small">{i + 1}</td>
                      <td className="fw-semibold">{d.name}</td>
                      <td><span className="badge bg-dark">{d.vehicle}</span></td>
                      <td>{d.phone}</td>
                      <td className="text-muted small">{d.license}</td>
                      <td>{d.route}</td>
                      <td><span className={`badge bg-${badgeColor[d.status]}`}>{d.status}</span></td>
                      <td>
                        <button className="btn btn-sm btn-outline-primary me-1" onClick={() => openEdit(d)}><FaEdit /></button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteId(d.id)}><FaTrash /></button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow" style={{ borderRadius: 14 }}>
              <div className="modal-header border-0 pb-0">
                <h6 className="modal-title fw-bold">{editId ? "✏️ Edit Driver" : "🧑✈️ Add New Driver"}</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  {!editId && (
                    <div className="alert alert-info small py-2 mb-3">
                      ℹ️ Driver add பண்ணா Vehicles, Fuel, KM எல்லாத்திலயும் automatically update ஆகும்
                    </div>
                  )}
                  <div className="row g-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Driver Name</label>
                      <input className="form-control" placeholder="Full Name" value={form.name} onChange={e => upd("name", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Vehicle No</label>
                      <input className="form-control" placeholder="TN38AB1234" value={form.vehicle} onChange={e => upd("vehicle", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Phone</label>
                      <input className="form-control" placeholder="9876543210" maxLength={10} value={form.phone} onChange={e => upd("phone", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">License No</label>
                      <input className="form-control" placeholder="TN-38-2020-0012345" value={form.license} onChange={e => upd("license", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Route</label>
                      <input className="form-control" placeholder="Madurai → Chennai" value={form.route} onChange={e => upd("route", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Status</label>
                      <select className="form-select" value={form.status} onChange={e => upd("status", e.target.value)}>
                        {statuses.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-light" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary d-flex align-items-center gap-2">
                    <FaCheck /> {editId ? "Update" : "Add Driver"}
                  </button>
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
              <h6 className="fw-bold mt-2">Delete Driver?</h6>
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
