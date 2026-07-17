import { Link, useLocation } from "react-router-dom";
import { FaTachometerAlt, FaCar, FaUserTie, FaGasPump, FaChartBar, FaUserPlus, FaUsers, FaRoad, FaMoneyBillWave, FaSignOutAlt, FaRoute } from "react-icons/fa";

const links = [
  { to: "/dashboard", icon: <FaTachometerAlt />, label: "Dashboard" },
  { to: "/vehicles", icon: <FaCar />, label: "Vehicles" },
  { to: "/drivers", icon: <FaUserTie />, label: "Drivers" },
  { to: "/fuel", icon: <FaGasPump />, label: "Fuel" },
  { to: "/travel-report", icon: <FaRoute />, label: "Travel Report" },
  { to: "/monthly-fees", icon: <FaMoneyBillWave />, label: "Monthly Fees" },
  { to: "/total-km", icon: <FaRoad />, label: "Total KM" },
  { to: "/onboarding", icon: <FaUserPlus />, label: "Onboarding" },
  { to: "/customers", icon: <FaUsers />, label: "Customers" },
  { to: "/reports", icon: <FaChartBar />, label: "Reports" },
];

function Sidebar() {
  const location = useLocation();
  return (
    <div className="d-flex flex-column p-3 text-white"
      style={{ width: 240, minHeight: "100vh", background: "#1e293b", position: "fixed", top: 0, left: 0, zIndex: 100 }}>
      <div className="text-center py-3 mb-2 border-bottom border-secondary">
        <div style={{ fontSize: 32 }}>🚛</div>
        <div className="fw-bold mt-1" style={{ fontSize: 15 }}>Fleet Manager</div>
        <small className="text-secondary">Tamil Nadu</small>
      </div>
      <ul className="nav flex-column gap-1 flex-grow-1">
        {links.map(l => (
          <li key={l.to} className="nav-item">
            <Link to={l.to} className={`nav-link d-flex align-items-center gap-2 rounded px-3 py-2 ${location.pathname === l.to ? "bg-primary text-white" : "text-white-50"}`}
              style={{ transition: "0.2s" }}>
              {l.icon} {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="border-top border-secondary pt-2">
        <Link to="/" className="nav-link text-danger d-flex align-items-center gap-2 px-3 py-2">
          <FaSignOutAlt /> Logout
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;
