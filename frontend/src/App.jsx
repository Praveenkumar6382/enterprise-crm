import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Leads from "./pages/Leads";
import Customers from "./pages/Customers";
import AddCustomer from "./pages/AddCustomer";
import Pipeline from "./pages/Pipeline";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";
import Notifications from "./pages/Notifications";
import ActivityLogs from "./pages/ActivityLogs";
import Reports from "./pages/Reports";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* AUTH ROUTES (NO SIDEBAR) */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* APP ROUTES (WITH SIDEBAR + NAVBAR) */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/add" element={<AddCustomer />} />
          <Route path="/pipeline" element={<Pipeline />} />
          <Route path="/notifications" element={<Notifications />}/>
          <Route path="/activities" element={<ActivityLogs />}/>
          <Route path="/reports" element={<Reports />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;