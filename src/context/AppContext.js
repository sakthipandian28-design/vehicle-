import { createContext, useContext, useState } from "react";

// ─── Initial Data ───────────────────────────────────────────────
const initDrivers = [
  { id: 1, name: "Ravi Kumar", vehicle: "TN38AB1234", phone: "9876543210", license: "TN-38-2018-0012345", route: "Madurai → Chennai", status: "Active" },
  { id: 2, name: "Suresh M",   vehicle: "TN59XY4567", phone: "9865432109", license: "TN-59-2019-0023456", route: "Coimbatore → Salem", status: "Active" },
  { id: 3, name: "Arun S",     vehicle: "TN72MN9876", phone: "9754321098", license: "TN-72-2017-0034567", route: "Tirunelveli → Madurai", status: "Leave" },
  { id: 4, name: "Murugan K",  vehicle: "TN01CD5678", phone: "9643210987", license: "TN-01-2020-0045678", route: "Chennai → Trichy", status: "Active" },
  { id: 5, name: "Selvam P",   vehicle: "TN45EF2345", phone: "9532109876", license: "TN-45-2016-0056789", route: "Salem → Erode", status: "Inactive" },
];

const initVehicles = [
  { id: 1, no: "TN38AB1234", name: "Tata Ace",       type: "Mini Truck",   driver: "Ravi Kumar", km: 12400, status: "Active" },
  { id: 2, no: "TN59XY4567", name: "Ashok Leyland",  type: "Heavy Truck",  driver: "Suresh M",   km: 34200, status: "Active" },
  { id: 3, no: "TN72MN9876", name: "Mahindra Bolero",type: "Pickup",       driver: "Arun S",     km: 8900,  status: "Maintenance" },
  { id: 4, no: "TN01CD5678", name: "Eicher Pro",     type: "Medium Truck", driver: "Murugan K",  km: 21000, status: "Active" },
  { id: 5, no: "TN45EF2345", name: "Force Traveller",type: "Van",          driver: "Selvam P",   km: 5600,  status: "Inactive" },
];

const initCustomers = [
  { id: 1, cid: "C001", name: "Anbu Traders",       city: "Chennai",     district: "Chennai",        phone: "9876543210", vehicles: 3, status: "Active" },
  { id: 2, cid: "C002", name: "Murugan Logistics",  city: "Madurai",     district: "Madurai",        phone: "9865432109", vehicles: 5, status: "Active" },
  { id: 3, cid: "C003", name: "Kavitha Enterprises",city: "Coimbatore",  district: "Coimbatore",     phone: "9754321098", vehicles: 2, status: "Active" },
  { id: 4, cid: "C004", name: "Selvan Transport",   city: "Trichy",      district: "Tiruchirappalli",phone: "9643210987", vehicles: 4, status: "Active" },
  { id: 5, cid: "C005", name: "Rajan & Co",         city: "Salem",       district: "Salem",          phone: "9532109876", vehicles: 1, status: "Inactive" },
  { id: 6, cid: "C006", name: "Priya Cargo",        city: "Tirunelveli", district: "Tirunelveli",    phone: "9421098765", vehicles: 3, status: "Active" },
  { id: 7, cid: "C007", name: "Karthik Movers",     city: "Erode",       district: "Erode",          phone: "9310987654", vehicles: 2, status: "Active" },
  { id: 8, cid: "C008", name: "Velu Transport",     city: "Vellore",     district: "Vellore",        phone: "9209876543", vehicles: 6, status: "Active" },
];

const initTrips = [
  { id: 1, vehicle: "TN38AB1234", driver: "Ravi Kumar", from: "Madurai",     to: "Chennai",    km: 462, fuel: 46, date: "2025-07-01", status: "Completed" },
  { id: 2, vehicle: "TN59XY4567", driver: "Suresh M",   from: "Coimbatore",  to: "Salem",      km: 165, fuel: 18, date: "2025-07-02", status: "Completed" },
  { id: 3, vehicle: "TN72MN9876", driver: "Arun S",     from: "Tirunelveli", to: "Madurai",    km: 150, fuel: 16, date: "2025-07-03", status: "In Transit" },
  { id: 4, vehicle: "TN01CD5678", driver: "Murugan K",  from: "Chennai",     to: "Trichy",     km: 330, fuel: 34, date: "2025-07-04", status: "Completed" },
  { id: 5, vehicle: "TN45EF2345", driver: "Selvam P",   from: "Erode",       to: "Coimbatore", km: 80,  fuel: 9,  date: "2025-07-05", status: "In Transit" },
];

const initFees = [
  { id: 1, customer: "Anbu Traders",        vehicle: "TN38AB1234", driver: "Ravi Kumar", month: "July 2025", amount: 18000, paid: 18000, status: "Paid" },
  { id: 2, customer: "Murugan Logistics",   vehicle: "TN59XY4567", driver: "Suresh M",   month: "July 2025", amount: 22000, paid: 10000, status: "Partial" },
  { id: 3, customer: "Kavitha Enterprises", vehicle: "TN72MN9876", driver: "Arun S",     month: "July 2025", amount: 15000, paid: 0,     status: "Pending" },
  { id: 4, customer: "Selvan Transport",    vehicle: "TN01CD5678", driver: "Murugan K",  month: "July 2025", amount: 20000, paid: 20000, status: "Paid" },
  { id: 5, customer: "Priya Cargo",         vehicle: "TN45EF2345", driver: "Selvam P",   month: "July 2025", amount: 17500, paid: 17500, status: "Paid" },
];

const initFuels = [
  { id: 1, vehicle: "TN38AB1234", driver: "Ravi Kumar", used: 120, cost: 9600,  month: "July 2025" },
  { id: 2, vehicle: "TN59XY4567", driver: "Suresh M",   used: 95,  cost: 7600,  month: "July 2025" },
  { id: 3, vehicle: "TN72MN9876", driver: "Arun S",     used: 140, cost: 11200, month: "July 2025" },
  { id: 4, vehicle: "TN01CD5678", driver: "Murugan K",  used: 110, cost: 8800,  month: "July 2025" },
];

const initKM = [
  { id: 1, vehicle: "TN38AB1234", name: "Tata Ace",        driver: "Ravi Kumar", jan: 1200, feb: 1350, mar: 1100, apr: 1500, may: 1400, jun: 1250 },
  { id: 2, vehicle: "TN59XY4567", name: "Ashok Leyland",   driver: "Suresh M",   jan: 2100, feb: 1900, mar: 2300, apr: 2000, may: 2200, jun: 1800 },
  { id: 3, vehicle: "TN72MN9876", name: "Mahindra Bolero", driver: "Arun S",     jan: 900,  feb: 850,  mar: 1000, apr: 750,  may: 800,  jun: 950  },
  { id: 4, vehicle: "TN01CD5678", name: "Eicher Pro",      driver: "Murugan K",  jan: 1800, feb: 1600, mar: 1900, apr: 1700, may: 1850, jun: 1650 },
];

// ─── localStorage helpers ────────────────────────────────────────
function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ─── Context ─────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [drivers,   setDriversRaw]   = useState(() => load("vms_drivers",   initDrivers));
  const [vehicles,  setVehiclesRaw]  = useState(() => load("vms_vehicles",  initVehicles));
  const [customers, setCustomersRaw] = useState(() => load("vms_customers", initCustomers));
  const [trips,     setTripsRaw]     = useState(() => load("vms_trips",     initTrips));
  const [fees,      setFeesRaw]      = useState(() => load("vms_fees",      initFees));
  const [fuels,     setFuelsRaw]     = useState(() => load("vms_fuel",      initFuels));
  const [kmData,    setKmRaw]        = useState(() => load("vms_km",        initKM));

  const [ids, setIds] = useState(() => load("vms_ids", { drivers: 6, vehicles: 6, customers: 9, trips: 6, fees: 6, fuels: 5, km: 5 }));

  // ── persist helpers ──
  const setDrivers   = v => { const n = typeof v === "function" ? v(drivers)   : v; setDriversRaw(n);   save("vms_drivers",   n); };
  const setVehicles  = v => { const n = typeof v === "function" ? v(vehicles)  : v; setVehiclesRaw(n);  save("vms_vehicles",  n); };
  const setCustomers = v => { const n = typeof v === "function" ? v(customers) : v; setCustomersRaw(n); save("vms_customers", n); };
  const setTrips     = v => { const n = typeof v === "function" ? v(trips)     : v; setTripsRaw(n);     save("vms_trips",     n); };
  const setFees      = v => { const n = typeof v === "function" ? v(fees)      : v; setFeesRaw(n);      save("vms_fees",      n); };
  const setFuels     = v => { const n = typeof v === "function" ? v(fuels)     : v; setFuelsRaw(n);     save("vms_fuel",      n); };
  const setKmData    = v => { const n = typeof v === "function" ? v(kmData)    : v; setKmRaw(n);        save("vms_km",        n); };

  const nextId = (key) => {
    const id = ids[key];
    const updated = { ...ids, [key]: id + 1 };
    setIds(updated);
    save("vms_ids", updated);
    return id;
  };

  // ── ADD DRIVER → auto-sync vehicles, trips, fees, fuels, km ──
  const addDriver = (form) => {
    const id = nextId("drivers");
    const driver = { ...form, id };
    setDrivers(prev => [driver, ...prev]);

    // auto-add to vehicles if vehicle no not exists
    if (form.vehicle && !vehicles.find(v => v.no === form.vehicle)) {
      const vid = nextId("vehicles");
      setVehicles(prev => [{ id: vid, no: form.vehicle, name: "New Vehicle", type: "Mini Truck", driver: form.name, km: 0, status: "Active" }, ...prev]);
    } else if (form.vehicle) {
      setVehicles(prev => prev.map(v => v.no === form.vehicle ? { ...v, driver: form.name } : v));
    }

    // auto-add to fuels
    const fid = nextId("fuels");
    setFuels(prev => [{ id: fid, vehicle: form.vehicle, driver: form.name, used: 0, cost: 0, month: "July 2025" }, ...prev]);

    // auto-add to km
    const kid = nextId("km");
    setKmData(prev => [{ id: kid, vehicle: form.vehicle, name: "New Vehicle", driver: form.name, jan: 0, feb: 0, mar: 0, apr: 0, may: 0, jun: 0 }, ...prev]);

    return driver;
  };

  const updateDriver = (id, form) => {
    setDrivers(prev => prev.map(d => d.id === id ? { ...d, ...form } : d));
    // sync driver name across all modules
    setVehicles(prev => prev.map(v => v.no === form.vehicle ? { ...v, driver: form.name } : v));
    setTrips(prev => prev.map(t => t.vehicle === form.vehicle ? { ...t, driver: form.name } : t));
    setFees(prev => prev.map(f => f.vehicle === form.vehicle ? { ...f, driver: form.name } : f));
    setFuels(prev => prev.map(f => f.vehicle === form.vehicle ? { ...f, driver: form.name } : f));
    setKmData(prev => prev.map(k => k.vehicle === form.vehicle ? { ...k, driver: form.name } : k));
  };

  const deleteDriver = (id) => setDrivers(prev => prev.filter(d => d.id !== id));

  // ── ADD VEHICLE → auto-sync drivers ──
  const addVehicle = (form) => {
    const id = nextId("vehicles");
    setVehicles(prev => [{ ...form, id, km: Number(form.km) }, ...prev]);
  };

  const updateVehicle = (id, form) => {
    setVehicles(prev => prev.map(v => v.id === id ? { ...form, id, km: Number(form.km) } : v));
    // sync vehicle status across trips
    setTrips(prev => prev.map(t => t.vehicle === form.no ? { ...t, driver: form.driver } : t));
  };

  const deleteVehicle = (id) => setVehicles(prev => prev.filter(v => v.id !== id));

  // ── ADD CUSTOMER ──
  const addCustomer = (form) => {
    const id = nextId("customers");
    const cid = `C${String(id).padStart(3, "0")}`;
    setCustomers(prev => [{ ...form, id, cid, vehicles: Number(form.vehicles) }, ...prev]);
  };

  const updateCustomer = (id, form) => setCustomers(prev => prev.map(c => c.id === id ? { ...c, ...form, vehicles: Number(form.vehicles) } : c));
  const deleteCustomer = (id) => setCustomers(prev => prev.filter(c => c.id !== id));

  // ── TRIPS ──
  const addTrip = (form) => {
    const id = nextId("trips");
    setTrips(prev => [{ ...form, id, km: Number(form.km), fuel: Number(form.fuel) }, ...prev]);
  };
  const deleteTrip = (id) => setTrips(prev => prev.filter(t => t.id !== id));

  // ── FEES ──
  const addFee = (form) => {
    const id = nextId("fees");
    const amt = Number(form.amount), pd = Number(form.paid);
    const status = pd >= amt ? "Paid" : pd > 0 ? "Partial" : "Pending";
    setFees(prev => [{ ...form, id, amount: amt, paid: pd, status }, ...prev]);
  };
  const updateFee = (id, form) => {
    const amt = Number(form.amount), pd = Number(form.paid);
    const status = pd >= amt ? "Paid" : pd > 0 ? "Partial" : "Pending";
    setFees(prev => prev.map(f => f.id === id ? { ...f, ...form, amount: amt, paid: pd, status } : f));
  };
  const deleteFee = (id) => setFees(prev => prev.filter(f => f.id !== id));

  // ── FUEL ──
  const addFuel = (form) => {
    const id = nextId("fuels");
    setFuels(prev => [{ ...form, id, used: Number(form.used), cost: Number(form.cost) }, ...prev]);
  };
  const deleteFuel = (id) => setFuels(prev => prev.filter(f => f.id !== id));

  // ── KM ──
  const addKm = (form) => {
    const id = nextId("km");
    setKmData(prev => [{ ...form, id, jan: Number(form.jan||0), feb: Number(form.feb||0), mar: Number(form.mar||0), apr: Number(form.apr||0), may: Number(form.may||0), jun: Number(form.jun||0) }, ...prev]);
  };
  const deleteKm = (id) => setKmData(prev => prev.filter(k => k.id !== id));

  return (
    <AppContext.Provider value={{
      drivers, addDriver, updateDriver, deleteDriver,
      vehicles, addVehicle, updateVehicle, deleteVehicle,
      customers, addCustomer, updateCustomer, deleteCustomer,
      trips, addTrip, deleteTrip,
      fees, addFee, updateFee, deleteFee,
      fuels, addFuel, deleteFuel,
      kmData, addKm, deleteKm,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
