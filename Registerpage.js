import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./anime.css";

function AnimeBg() {
  return (
    <div className="anime-bg">
      <div className="grid-lines" />
      <div className="orb orb1" /><div className="orb orb2" /><div className="orb orb3" />
      <div className="particles">
        {[...Array(10)].map((_, i) => <div key={i} className="particle" />)}
      </div>
    </div>
  );
}

export default function RegistrationPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registered as ${form.name}`);
    navigate("/login");
  };

  return (
    <>
      <AnimeBg />
      <div className="anime-card">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="field-group">
            <label>Name</label>
            <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="field-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div className="field-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>
          <button type="submit">Register</button>
        </form>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </>
  );
}
