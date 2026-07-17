import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaPlus, FaEdit, FaTrash, FaCheck } from "react-icons/fa";
import { useApp } from "../context/AppContext";
import { StatCard } from "../hooks/useStore";

const badge = { Paid: "success", Partial: "warning", Pending: "danger" };
const months = ["July 2025","June 2025","May 2025","April 2025"];
const empty = { customer: "", vehicle: "", driver: "", month: "July 2025", amount: "", paid: "" };

export default function MonthlyFees() {
  const { fees, addFee, updateFee, deleteFee, customers, vehicles, drivers } = useApp();
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [flashId, setFlashId] = useState(null);
  const [selMonth, setSelMonth] = useState("July 2025");

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // auto-fill driver when vehicle selected
  const onVehicleChange = (no) => {
    const v = vehicles.find(v => v.no === no);
    setForm(f => ({ ...f, vehicle: no, driver: v ? v.driver : f.driver }));
  };

  // auto-fill vehicle when customer selected
  const onCustomerChange = (name) => {
    const c = customers.find(c => c.name === name);
    setForm(f => ({ ...f, customer: name }));
  };

  const openAdd = () => { setForm(empty); setEditId(null); setShowModal(true); };
  const openEdit = (f) => { setForm({ customer: f.customer, vehicle: f.vehicle, driver: f.driver || "", month: f.month, amount: f.amount, paid: f.paid }); setEditId(f.id); setShowModal(true); };

  const handleSave = (e) => {
    e.preventDefault();
    if (editId) { updateFee(editId, form); setFlashId(editId); }
    else { addFee(form); setFlashId(Date.now()); }
    setShowModal(false);
    setTimeout(() => setFlashId(null), 1500);
  };

  const handleDelete = () => { deleteFee(deleteId); setDeleteId(null); };

  const monthFees = fees.filter(f => f.month === selMonth);
  const totalAmt  = monthFees.reduce((s, f) => s + f.amount, 0);
  const totalPaid = monthFees.reduce((s, f) => s + f.paid, 0);

  const stats = [
    { label: "Total Records", value: fees.length,          color: "#2563eb", icon: "📋" },
    { label: "Total Amount",  value: totalAmt,             color: "#7c3aed", icon: "💰" },
    { label: "Collected",     value: totalPaid,            color: "#16a34a", icon: "✅" },
    { label: "Pending",       value: totalAmt - totalPaid, color: "#dc2626", icon: "⏳" },
  ];

  return (
    <div className="d-flex" style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ marginLeft: 240, flex: 1, padding: "24px 28px" }}>
        <Navbar />
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-bold mb-0">💰 Monthly Fees</h5>
          <div className="d-flex gap-2">
            <select className="form-select form-select-sm" style={{ width: 160 }} value={selMonth} onChange={e => setSelMonth(e.target.value)}>
              {months.map(m => <option key={m}>{m}</option>)}
            </select>
            <button className="btn btn-primary btn-sm d-flex align-items-center gap-1" onClick={openAdd}><FaPlus /> Add</button>
          </div>
        </div>

        <div className="row g-3 mb-4">
          {stats.map((s, i) => <div key={i} className="col-6 col-md-3"><StatCard {...s} /></div>)}
        </div>

        <div className="card border-0 shadow-sm" style={{ borderRadius: 12 }}>
          <div className="table-responsive">
            <table className="table table-hover mb-0 align-middle">
              <thead className="table-dark">
                <tr><th>#</th><th>Customer</th><th>Vehicle</th><th>Driver</th><th>Month</th><th>Amount</th><th>Paid</th><th>Due</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {monthFees.length === 0
                  ? <tr><td colSpan={10} className="text-center text-muted py-4">No records found</td></tr>
                  : monthFees.map((f, i) => (
                    <tr key={f.id} style={{ background: flashId === f.id ? "#dbeafe" : "", transition: "background 0.8s" }}>
                      <td className="text-muted small">{i + 1}</td>
                      <td className="fw-semibold">{f.customer}</td>
                      <td><span className="badge bg-secondary">{f.vehicle}</span></td>
                      <td>{f.driver}</td>
                      <td>{f.month}</td>
                      <td>₹{f.amount.toLocaleString()}</td>
                      <td className="text-success fw-semibold">₹{f.paid.toLocaleString()}</td>
                      <td className="text-danger fw-semibold">₹{(f.amount - f.paid).toLocaleString()}</td>
                      <td><span className={`badge bg-${badge[f.status]}`}>{f.status}</span></td>
                      <td>
                        <button className="btn btn-sm btn-outline-primary me-1" onClick={() => openEdit(f)}><FaEdit /></button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteId(f.id)}><FaTrash /></button>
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
                <h6 className="modal-title fw-bold">{editId ? "✏️ Edit Fee" : "💰 Add Fee Record"}</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Customer</label>
                      <select className="form-select" value={form.customer} onChange={e => onCustomerChange(e.target.value)} required>
                        <option value="">Select Customer</option>
                        {customers.map(c => <option key={c.id}>{c.name}</option>)}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Vehicle No</label>
                      <select className="form-select" value={form.vehicle} onChange={e => onVehicleChange(e.target.value)} required>
                        <option value="">Select Vehicle</option>
                        {vehicles.map(v => <option key={v.id} value={v.no}>{v.no}</option>)}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Driver</label>
                      <select className="form-select" value={form.driver} onChange={e => upd("driver", e.target.value)}>
                        <option value="">Select Driver</option>
                        {drivers.map(d => <option key={d.id}>{d.name}</option>)}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Month</label>
                      <select className="form-select" value={form.month} onChange={e => upd("month", e.target.value)}>
                        {months.map(m => <option key={m}>{m}</option>)}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Total Amount (₹)</label>
                      <input className="form-control" type="number" placeholder="18000" value={form.amount} onChange={e => upd("amount", e.target.value)} required />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold">Amount Paid (₹)</label>
                      <input className="form-control" type="number" placeholder="0" value={form.paid} onChange={e => upd("paid", e.target.value)} required />
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-light" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary d-flex align-items-center gap-2"><FaCheck /> {editId ? "Update" : "Add Record"}</button>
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
