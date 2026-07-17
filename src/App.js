import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import LoginPage from "./LoginPage";
import RegistrationPage from "./Registerpage";
import Dashboard from "./Pages/Dashboard";
import Vehicles from "./Pages/Vehicles";
import DriversPage from "./Pages/DriversPage";
import Fuel from "./Pages/Fuel";
import Reports from "./Pages/Reports";
import Customers from "./Pages/Customers";
import MonthlyFees from "./Pages/MonthlyFees";
import TotalKM from "./Pages/TotalKM";
import Onboarding from "./Pages/Onboarding";
import TravelReportPage from "./Pages/TravelReportPage";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"              element={<LoginPage />} />
          <Route path="/login"         element={<LoginPage />} />
          <Route path="/register"      element={<RegistrationPage />} />
          <Route path="/dashboard"     element={<Dashboard />} />
          <Route path="/vehicles"      element={<Vehicles />} />
          <Route path="/drivers"       element={<DriversPage />} />
          <Route path="/fuel"          element={<Fuel />} />
          <Route path="/reports"       element={<Reports />} />
          <Route path="/customers"     element={<Customers />} />
          <Route path="/monthly-fees"  element={<MonthlyFees />} />
          <Route path="/total-km"      element={<TotalKM />} />
          <Route path="/onboarding"    element={<Onboarding />} />
          <Route path="/travel-report" element={<TravelReportPage />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
