import { useApp } from "../context/AppContext";

const badge = { Active: "success", Leave: "warning", Inactive: "danger" };

function DriverTable() {
  const { drivers } = useApp();
  return (
    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: 12 }}>
      <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center pt-3">
        <h6 className="fw-bold mb-0">🧑✈️ Drivers List</h6>
      </div>
      <div className="table-responsive">
        <table className="table table-hover mb-0 align-middle">
          <thead className="table-light">
            <tr><th>Driver</th><th>Vehicle No</th><th>Phone</th><th>Route</th><th>Status</th></tr>
          </thead>
          <tbody>
            {drivers.length === 0
              ? <tr><td colSpan={5} className="text-center text-muted py-3">No drivers added</td></tr>
              : drivers.map(d => (
                <tr key={d.id}>
                  <td className="fw-semibold">{d.name}</td>
                  <td><span className="badge bg-secondary">{d.vehicle}</span></td>
                  <td>{d.phone}</td>
                  <td>{d.route}</td>
                  <td><span className={`badge bg-${badge[d.status]}`}>{d.status}</span></td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DriverTable;
