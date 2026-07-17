import { useApp } from "../context/AppContext";

function FuelReport() {
  const { fuels } = useApp();
  return (
    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: 12 }}>
      <div className="card-header bg-white border-0 pt-3">
        <h6 className="fw-bold mb-0">⛽ Fuel Consumption</h6>
      </div>
      <div className="table-responsive">
        <table className="table table-hover mb-0 align-middle">
          <thead className="table-light">
            <tr><th>Vehicle</th><th>Driver</th><th>Fuel Used</th><th>Cost</th><th>Month</th></tr>
          </thead>
          <tbody>
            {fuels.length === 0
              ? <tr><td colSpan={5} className="text-center text-muted py-3">No fuel records added</td></tr>
              : fuels.slice(0, 5).map(f => (
                <tr key={f.id}>
                  <td><span className="badge bg-secondary">{f.vehicle}</span></td>
                  <td>{f.driver}</td>
                  <td className="text-warning fw-semibold">{f.used} L</td>
                  <td className="fw-semibold text-success">₹{f.cost.toLocaleString()}</td>
                  <td className="small text-muted">{f.month}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FuelReport;
