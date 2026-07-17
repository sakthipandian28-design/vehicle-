import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import TravelReport from "../components/TravelReport";
import FuelReport from "../components/FuelReport";
import FuelChart from "../components/FuelChart";

function Reports() {
  return (
    <div className="d-flex" style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ marginLeft: 240, flex: 1, padding: "24px 28px" }}>
        <Navbar />
        <h5 className="fw-bold mb-4">📊 Reports</h5>
        <div className="row g-4">
          <div className="col-lg-6"><TravelReport /></div>
          <div className="col-lg-6"><FuelReport /></div>
        </div>
        <FuelChart />
      </div>
    </div>
  );
}

export default Reports;
