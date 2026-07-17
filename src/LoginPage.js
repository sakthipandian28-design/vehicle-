import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ background: "linear-gradient(135deg, #1e293b 0%, #2563eb 100%)" }}>
      <div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: 420, borderRadius: 16 }}>
        <div className="text-center mb-4">
          <div style={{ fontSize: 48 }}>🚛</div>
          <h4 className="fw-bold mt-2" style={{ color: "#1e293b" }}>Vehicle Management System</h4>
          <p className="text-muted small">Tamil Nadu Fleet Operations</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input className="form-control" type="email" placeholder="admin@vms.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input className="form-control" type="password" placeholder="••••••••"
              value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>
          <button className="btn btn-primary w-100 fw-bold py-2" type="submit">Login</button>
        </form>
        <p className="text-center mt-3 mb-0 small">
          No account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
