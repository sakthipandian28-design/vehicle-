import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaPlus, FaEdit, FaTrash, FaSearch, FaTimes, FaCheck } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import { StatCard } from "../hooks/useStore";

const districts = ["Chennai","Coimbatore","Madurai","Trichy","Salem","Tirunelveli","Erode","Vellore","Thanjavur","Dindigul","Kanchipuram","Namakkal"];
const empty = { name: "", city: "", district: "Chennai", phone: "", vehicles: "", status: "Active" };

export default function Customers() {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useApp();
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [deleteId, setDeleteId] = useState(null);
  const [flashId, setFlashId] = useState(null);

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const openAdd = () => { setForm(empty); setEditId(null); setShowModal(true); };
  const openEdit = (c) => { setForm({ name: c.name, city: c.city, district: c.district, phone: c.phone, vehicles: c.vehicles, status: c.status }); setEditId(c.id); setShowModal(true); };

  const handleSave = (e) => {
    e.preventDefault();
    if (editId) { updateCustomer(editId, form); setFlashId(editId); }
    else { addCustomer(form); setFlashId(Date.now()); }
    setShowModal(false);
    setTimeout(() => setFlashId(null), 1500);
  };

  const handleDelete = () => { deleteCustomer(deleteId); setDeleteId(null); };

  const filtered = customers.filter(c => {
    const q = search.toLowerCase();
    return [c.name, c.city, c.district, c.phone].some(x => x.toLowerCase().includes(q))
      && (filterStatus === "All" || c.status === filterStatus);
  });

  const stats = [
    { label: "Total Customers",  value: customers.length, color: "#2563eb", icon: "👥" },
    { label: "Active",           value: customers.filter(c => c.status === "Active").length,   color: "#16a34a", icon: "✅" },
    { label: "Inactive",         value: customers.filter(c => c.status === "Inactive").length, color: "#dc2626", icon: "❌" },
    { label: "Districts Covered",value: [...new Set(customers.map(c => c.district))].length,   color: "#7c3aed", icon: "📍" },
  ];

  return (
    <div className="d-flex" style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ marginLeft: 240, flex: 1, padding: "24px 28px" }}>
        <Navbar />
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div><h5 className="fw-bold mb-0">👥 Customers</h5><small className="text-muted">Tamil Nadu Region</small></div>
          <button className="btn btn-primary d-flex align-items-center gap-2" onClick={openAdd}><FaPlus /> Add Customer</button>
        </div>

        <div className="row g-3 mb-4">
          {stats.map((s, i) => <div key={i} className="col-6 col-md-3"><StatCard {...s} /></div>)}
        </div>

        <div className="card border-0 shadow-sm" style={{ borderRadius: 12 }}>
          <div className="card-header bg-white border-0 d-flex flex-wrap gap-2 align-items-center justify-content-between pt-3 pb-2">
            <div className="d-flex align-items-center gap-2 bg-light px-3 py-1 rounded-pill">
              <FaSearch className="text-muted" size={13} />
              <input className="border-0 bg-transparent small" placeholder="Search name, city, district..."
                value={search} onChange={e => setSearch(e.target.value)} style={{ outline: "none", width: 210 }} />
              {search && <FaTimes className="text-muted" style={{ cursor: "pointer" }} onClick={() => setSearch("")} size={12} />}
            </div>
            <div className="d-flex gap-2">
              {["All","Active","Inactive"].map(s => (
                <button key={s} onClick={() => setFilterStatus(s)}
                  className={`btn btn-sm ${filterStatus === s ? "btn-primary" : "btn-outline-secondary"}`}
                  style={{ borderRadius: 20 }}>{s}</button>
              ))}
            </div>
          </div>
          <div className="table-responsive">
            <table className="table table-hover mb-0 align-middle">
              <thead className="table-dark">
                <tr><th>#</th><th>ID</th><th>Customer Name</th><th>City</th><th>District</th><th>Phone</th><th>Vehicles</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0
                  ? <tr><td colSpan={9} className="text-center text-muted py-4">No customers found</td></tr>
                  : filtered.map((c, i) => (
                    <tr key={c.id} style={{ background: flashId === c.id ? "#dbeafe" : "", transition: "background 0.8s" }}>
                      <td className="text-muted small">{i + 1}</td>
                      <td><span className="badge bg-secondary">{c.cid}</span></td>
                      <td className="fw-semibold">{c.name}</td>
                      <td>{c.city}</td><td>{c.district}</td><td>{c.phone}</td>
                      <td><span className="badge bg-primary">{c.vehicles}</span></td>
                      <td><span className={`badge bg-${c.status === "Active" ? "success" : "danger"}`}>{c.status}</span></td>
                      <td>
                        <button className="btn btn-sm btn-outline-primary me-1" onClick={() => openEdit(c)}><FaEdit /></button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteId(c.id)}><FaTrash /></button>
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
                <h6 className="modal-title fw-bold">{editId ? "✏️ Edit Customer" : "👥 Add New Customer"}</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Customer Name</label>
                      <input className="form-control" placeholder="e.g. Murugan Logistics" value={form.name} onChange={e => upd("name", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">City</label>
                      <input className="form-control" placeholder="City" value={form.city} onChange={e => upd("city", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">District</label>
                      <select className="form-select" value={form.district} onChange={e => upd("district", e.target.value)}>
                        {districts.map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Phone</label>
                      <input className="form-control" placeholder="9876543210" maxLength={10} value={form.phone} onChange={e => upd("phone", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">No. of Vehicles</label>
                      <input className="form-control" type="number" min={1} placeholder="1" value={form.vehicles} onChange={e => upd("vehicles", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Status</label>
                      <select className="form-select" value={form.status} onChange={e => upd("status", e.target.value)}>
                        <option>Active</option><option>Inactive</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-light" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary d-flex align-items-center gap-2">
                    <FaCheck /> {editId ? "Update" : "Add Customer"}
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
              <h6 className="fw-bold mt-2">Delete Customer?</h6>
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
