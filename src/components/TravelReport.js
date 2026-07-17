import { useApp } from "../context/AppContext";

const badge = { Completed: "success", "In Transit": "warning", Cancelled: "danger" };

function TravelReport() {
  const { trips } = useApp();
  return (
    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: 12 }}>
      <div className="card-header bg-white border-0 pt-3">
        <h6 className="fw-bold mb-0">🛣️ Travel Report</h6>
      </div>
      <div className="table-responsive">
        <table className="table table-hover mb-0 align-middle">
          <thead className="table-light">
            <tr><th>Vehicle</th><th>From → To</th><th>Distance</th><th>Date</th><th>Status</th></tr>
          </thead>
          <tbody>
            {trips.length === 0
              ? <tr><td colSpan={5} className="text-center text-muted py-3">No trips added</td></tr>
              : trips.slice(0, 5).map(t => (
                <tr key={t.id}>
                  <td><span className="badge bg-secondary">{t.vehicle}</span></td>
                  <td className="small">{t.from} → {t.to}</td>
                  <td className="fw-semibold text-primary">{t.km} KM</td>
                  <td className="small text-muted">{t.date}</td>
                  <td><span className={`badge bg-${badge[t.status]}`}>{t.status}</span></td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TravelReport;
