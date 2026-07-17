function Navbar() {
  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4 mb-4" style={{ borderRadius: 10 }}>
      <div className="d-flex align-items-center gap-2">
        <input className="form-control form-control-sm" type="search" placeholder="Search..." style={{ width: 220 }} />
      </div>
      <div className="d-flex align-items-center gap-3">
        <span className="fs-5">🔔</span>
        <span className="fs-5">📧</span>
        <div className="d-flex align-items-center gap-2">
          <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style={{ width: 34, height: 34, fontSize: 14 }}>A</div>
          <span className="fw-semibold small">Admin</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
