const cards = [
  { label: "Total Vehicles", value: "25", icon: "🚛", color: "#2563eb" },
  { label: "Total Drivers", value: "18", icon: "👨‍✈️", color: "#16a34a" },
  { label: "Fuel Consumed", value: "1200 L", icon: "⛽", color: "#ea580c" },
  { label: "Total Distance", value: "15000 KM", icon: "🛣️", color: "#7c3aed" },
  { label: "Monthly Fees", value: "₹2,40,000", icon: "💰", color: "#0891b2" },
  { label: "Active Customers", value: "42", icon: "👥", color: "#be185d" },
];

function DashboardCards() {
  return (
    <div className="row g-3 mb-4">
      {cards.map((c, i) => (
        <div key={i} className="col-6 col-md-4 col-xl-2">
          <div className="card h-100 border-0 shadow-sm text-center p-3" style={{ borderRadius: 12 }}>
            <div style={{ fontSize: 28 }}>{c.icon}</div>
            <div className="fw-bold mt-2" style={{ color: c.color, fontSize: 22 }}>{c.value}</div>
            <div className="text-muted small mt-1">{c.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
