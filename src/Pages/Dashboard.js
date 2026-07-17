import "../styles/dashboard.css";
import "../styles/cards.css";
import "../styles/table.css";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import FuelChart from "../components/FuelChart";
import { useApp } from "../context/AppContext";
import { useRef } from "react";
import { StatCard } from "../hooks/useStore";

const badgeColor = {
  Active: "#16a34a", Leave: "#ea580c", Inactive: "#dc2626",
  Completed: "#16a34a", "In Transit": "#ea580c", Cancelled: "#dc2626",
  Paid: "#16a34a", Partial: "#ea580c", Pending: "#dc2626",
  Maintenance: "#ea580c",
};

function Badge({ val }) {
  return (
    <span style={{
      background: (badgeColor[val] || "#64748b") + "20",
      color: badgeColor[val] || "#64748b",
      padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600
    }}>{val}</span>
  );
}

function CustomerSlider({ customers }) {
  const ref = useRef(null);
  const scroll = (d) => ref.current.scrollBy({ left: d * 240, behavior: "smooth" });

  return (
    <div className="table-container" style={{ marginTop: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>👥 Customers</h2>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => scroll(-1)} style={{ padding: "4px 12px", borderRadius: 20, background: "#f1f5f9", color: "#1e293b", border: "1px solid #cbd5e1", cursor: "pointer", fontSize: 16 }}>‹</button>
          <button onClick={() => scroll(1)}  style={{ padding: "4px 12px", borderRadius: 20, background: "#f1f5f9", color: "#1e293b", border: "1px solid #cbd5e1", cursor: "pointer", fontSize: 16 }}>›</button>
        </div>
      </div>
      <div ref={ref} style={{ display: "flex", gap: 14, overflowX: "auto", scrollbarWidth: "none", paddingBottom: 4 }}>
        {customers.length === 0
          ? <p style={{ color: "#94a3b8", fontSize: 14 }}>No customers added yet</p>
          : customers.map(c => (
            <div key={c.id} style={{
              minWidth: 200, background: "#f8fafc", border: "1px solid #e2e8f0",
              borderRadius: 10, padding: "14px 16px", flexShrink: 0
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 11, background: "#e2e8f0", padding: "2px 8px", borderRadius: 10, color: "#475569" }}>{c.cid}</span>
                <Badge val={c.status} />
              </div>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>📍 {c.city}, {c.district}</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>📞 {c.phone}</div>
              <div style={{ fontSize: 12, color: "#2563eb", marginTop: 4 }}>🚛 {c.vehicles} vehicles</div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { drivers, vehicles, customers, trips, fees, fuels } = useApp();

  const totalKM   = trips.reduce((s, t) => s + t.km, 0);
  const totalFuel = fuels.reduce((s, f) => s + f.used, 0);
  const totalFees = fees.reduce((s, f) => s + f.amount, 0);

  const cardData = [
    { label: "Total Vehicles", value: vehicles.length,  color: "#2563eb", icon: "🚛" },
    { label: "Total Drivers",  value: drivers.length,   color: "#16a34a", icon: "🧑✈️" },
    { label: "Fuel Consumed",  value: totalFuel,        color: "#ea580c", icon: "⛽" },
    { label: "Total Distance", value: totalKM,          color: "#7c3aed", icon: "🛣️" },
    { label: "Monthly Fees",   value: totalFees,        color: "#0891b2", icon: "💰" },
    { label: "Customers",      value: customers.length, color: "#be185d", icon: "👥" },
  ];

  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <Navbar />

        {/* Stats Cards */}
        <div className="cards" style={{ gridTemplateColumns: "repeat(6,1fr)" }}>
          {cardData.map((c, i) => (
            <div key={i} className="card" style={{ textAlign: "center", padding: 16 }}>
              <div style={{ fontSize: 28 }}>{c.icon}</div>
              <h2 style={{ color: c.color, fontSize: 24, margin: "6px 0 4px" }}>{c.value}</h2>
              <h3 style={{ fontSize: 12, color: "#64748b", margin: 0 }}>{c.label}</h3>
            </div>
          ))}
        </div>

        {/* Drivers Table + Chart */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 20, marginBottom: 20 }}>
          <div className="table-container" style={{ marginTop: 0 }}>
            <h2>🧑✈️ Drivers List</h2>
            <table style={{ borderSpacing: 0 }}>
              <thead>
                <tr>
                  <th style={{ padding: "14px 20px" }}>Driver</th>
                  <th style={{ padding: "14px 20px" }}>Vehicle No</th>
                  <th style={{ padding: "14px 20px" }}>Phone</th>
                  <th style={{ padding: "14px 20px" }}>Route</th>
                  <th style={{ padding: "14px 20px" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {drivers.length === 0
                  ? <tr><td colSpan={5} style={{ textAlign: "center", color: "#94a3b8", padding: "20px" }}>No drivers added</td></tr>
                  : drivers.map(d => (
                    <tr key={d.id}>
                      <td style={{ fontWeight: 600, padding: "14px 20px" }}>{d.name}</td>
                      <td style={{ padding: "14px 20px" }}><span style={{ background: "#1e293b", color: "white", padding: "3px 10px", borderRadius: 6, fontSize: 12 }}>{d.vehicle}</span></td>
                      <td style={{ padding: "14px 20px" }}>{d.phone}</td>
                      <td style={{ padding: "14px 20px" }}>{d.route}</td>
                      <td style={{ padding: "14px 20px" }}><Badge val={d.status} /></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <div className="card" style={{ padding: 16, marginTop: 0 }}>
            <FuelChart />
          </div>
        </div>

        {/* Customers Horizontal Scroll */}
        <CustomerSlider customers={customers} />

        {/* Travel Report + Fuel Report */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 20 }}>
          <div className="table-container" style={{ marginTop: 0 }}>
            <h2>🛣️ Travel Report</h2>
            <table>
              <thead>
                <tr><th>Vehicle</th><th>From → To</th><th>KM</th><th>Date</th><th>Status</th></tr>
              </thead>
              <tbody>
                {trips.length === 0
                  ? <tr><td colSpan={5} style={{ textAlign: "center", color: "#94a3b8" }}>No trips added</td></tr>
                  : trips.slice(0, 5).map(t => (
                    <tr key={t.id}>
                      <td><span style={{ background: "#1e293b", color: "white", padding: "2px 8px", borderRadius: 6, fontSize: 12 }}>{t.vehicle}</span></td>
                      <td style={{ fontSize: 13 }}>{t.from} → {t.to}</td>
                      <td style={{ fontWeight: 600, color: "#2563eb" }}>{t.km} KM</td>
                      <td style={{ fontSize: 12, color: "#64748b" }}>{t.date}</td>
                      <td><Badge val={t.status} /></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <div className="table-container" style={{ marginTop: 0 }}>
            <h2>⛽ Fuel Consumption</h2>
            <table>
              <thead>
                <tr><th>Vehicle</th><th>Driver</th><th>Fuel Used</th><th>Cost</th><th>Month</th></tr>
              </thead>
              <tbody>
                {fuels.length === 0
                  ? <tr><td colSpan={5} style={{ textAlign: "center", color: "#94a3b8" }}>No fuel records added</td></tr>
                  : fuels.slice(0, 5).map(f => (
                    <tr key={f.id}>
                      <td><span style={{ background: "#64748b", color: "white", padding: "2px 8px", borderRadius: 6, fontSize: 12 }}>{f.vehicle}</span></td>
                      <td>{f.driver}</td>
                      <td style={{ fontWeight: 600, color: "#ea580c" }}>{f.used} L</td>
                      <td style={{ fontWeight: 600, color: "#16a34a" }}>₹{f.cost.toLocaleString()}</td>
                      <td style={{ fontSize: 12, color: "#64748b" }}>{f.month}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Monthly Fees */}
        <div className="table-container" style={{ marginTop: 20 }}>
          <h2>💰 Monthly Fees</h2>
          <table>
            <thead>
              <tr><th>Customer</th><th>Vehicle</th><th>Month</th><th>Amount</th><th>Paid</th><th>Due</th><th>Status</th></tr>
            </thead>
            <tbody>
              {fees.length === 0
                ? <tr><td colSpan={7} style={{ textAlign: "center", color: "#94a3b8" }}>No fee records added</td></tr>
                : fees.slice(0, 5).map(f => (
                  <tr key={f.id}>
                    <td style={{ fontWeight: 600 }}>{f.customer}</td>
                    <td><span style={{ background: "#64748b", color: "white", padding: "2px 8px", borderRadius: 6, fontSize: 12 }}>{f.vehicle}</span></td>
                    <td style={{ fontSize: 12, color: "#64748b" }}>{f.month}</td>
                    <td>₹{f.amount.toLocaleString()}</td>
                    <td style={{ fontWeight: 600, color: "#16a34a" }}>₹{f.paid.toLocaleString()}</td>
                    <td style={{ fontWeight: 600, color: "#dc2626" }}>₹{(f.amount - f.paid).toLocaleString()}</td>
                    <td><Badge val={f.status} /></td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
