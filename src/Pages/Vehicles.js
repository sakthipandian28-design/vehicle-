import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaPlus, FaEdit, FaTrash, FaSearch, FaTimes, FaCheck } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import { StatCard } from "../hooks/useStore";

const empty = { no: "", name: "", type: "Mini Truck", driver: "", km: "", status: "Active" };
const types = ["Mini Truck", "Heavy Truck", "Pickup", "Van", "Medium Truck"];
const statuses = ["Active", "Maintenance", "Inactive"];
const badgeColor = { Active: "success", Maintenance: "warning", Inactive: "danger" };

export default function Vehicles() {
  const { vehicles, addVehicle, updateVehicle, deleteVehicle, drivers } = useApp();
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [deleteId, setDeleteId] = useState(null);
  const [flashId, setFlashId] = useState(null);

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const openAdd = () => { setForm(empty); setEditId(null); setShowModal(true); };
  const openEdit = (v) => { setForm({ ...v }); setEditId(v.id); setShowModal(true); };

  const handleSave = (e) => {
    e.preventDefault();
    if (editId) {
      updateVehicle(editId, form);
      setFlashId(editId);
    } else {
      addVehicle(form);
      setFlashId(vehicles.length > 0 ? vehicles[0].id + 1 : 1);
    }
    setShowModal(false);
    setTimeout(() => setFlashId(null), 1500);
  };

  const handleDelete = () => { deleteVehicle(deleteId); setDeleteId(null); };

  const filtered = vehicles.filter(v => {
    const q = search.toLowerCase();
    return [v.no, v.name, v.driver, v.type].some(x => x.toLowerCase().includes(q))
      && (filterStatus === "All" || v.status === filterStatus);
  });

  const stats = [
    { label: "Total Vehicles",  value: vehicles.length, color: "#2563eb", icon: "🚛" },
    { label: "Active",          value: vehicles.filter(v => v.status === "Active").length,      color: "#16a34a", icon: "✅" },
    { label: "Maintenance",     value: vehicles.filter(v => v.status === "Maintenance").length, color: "#ea580c", icon: "🔧" },
    { label: "Inactive",        value: vehicles.filter(v => v.status === "Inactive").length,    color: "#dc2626", icon: "❌" },
  ];

  return (
    <div className="d-flex" style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ marginLeft: 240, flex: 1, padding: "24px 28px" }}>
        <Navbar />
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h5 className="fw-bold mb-0">🚛 Vehicles</h5>
            <small className="text-muted">{vehicles.length} vehicles registered</small>
          </div>
          <button className="btn btn-primary d-flex align-items-center gap-2" onClick={openAdd}>
            <FaPlus /> Add Vehicle
          </button>
        </div>

        <div className="row g-3 mb-4">
          {stats.map((s, i) => <div key={i} className="col-6 col-md-3"><StatCard {...s} /></div>)}
        </div>

        <div className="card border-0 shadow-sm" style={{ borderRadius: 12 }}>
          <div className="card-header bg-white border-0 d-flex flex-wrap gap-2 align-items-center justify-content-between pt-3 pb-2">
            <div className="d-flex align-items-center gap-2 bg-light px-3 py-1 rounded-pill">
              <FaSearch className="text-muted" size={13} />
              <input className="border-0 bg-transparent small" placeholder="Search vehicle, driver..."
                value={search} onChange={e => setSearch(e.target.value)} style={{ outline: "none", width: 200 }} />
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
                <tr><th>#</th><th>Vehicle No</th><th>Name</th><th>Type</th><th>Driver</th><th>Total KM</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0
                  ? <tr><td colSpan={8} className="text-center text-muted py-4">No vehicles found</td></tr>
                  : filtered.map((v, i) => (
                    <tr key={v.id} style={{ background: flashId === v.id ? "#dbeafe" : "", transition: "background 0.8s" }}>
                      <td className="text-muted small">{i + 1}</td>
                      <td><span className="badge bg-dark">{v.no}</span></td>
                      <td className="fw-semibold">{v.name}</td>
                      <td><span className="badge bg-light text-dark border">{v.type}</span></td>
                      <td>{v.driver}</td>
                      <td className="fw-semibold text-primary">{Number(v.km).toLocaleString()} KM</td>
                      <td><span className={`badge bg-${badgeColor[v.status]}`}>{v.status}</span></td>
                      <td>
                        <button className="btn btn-sm btn-outline-primary me-1" onClick={() => openEdit(v)}><FaEdit /></button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteId(v.id)}><FaTrash /></button>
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
                <h6 className="modal-title fw-bold">{editId ? "✏️ Edit Vehicle" : "🚛 Add New Vehicle"}</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Vehicle No</label>
                      <input className="form-control" placeholder="TN38AB1234" value={form.no} onChange={e => upd("no", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Vehicle Name</label>
                      <input className="form-control" placeholder="Tata Ace" value={form.name} onChange={e => upd("name", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Type</label>
                      <select className="form-select" value={form.type} onChange={e => upd("type", e.target.value)}>
                        {types.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Driver Name</label>
                      <select className="form-select" value={form.driver} onChange={e => upd("driver", e.target.value)}>
                        <option value="">Select Driver</option>
                        {drivers.map(d => <option key={d.id}>{d.name}</option>)}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Total KM</label>
                      <input className="form-control" type="number" placeholder="0" value={form.km} onChange={e => upd("km", e.target.value)} required />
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
                    <FaCheck /> {editId ? "Update" : "Add Vehicle"}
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
              <h6 className="fw-bold mt-2">Delete Vehicle?</h6>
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
