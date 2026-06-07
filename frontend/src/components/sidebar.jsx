const user = JSON.parse(localStorage.getItem("user") || "{}");
const role = user?.role;

console.log("USER OBJECT 👉", user);
console.log("ROLE VALUE 👉", role, typeof role);
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaUserPlus,
  FaColumns,
  FaBell,
  FaHistory,
  FaUserCircle,
  FaCreditCard,
  FaChartBar,
} from "react-icons/fa";

function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user?.role; // "Admin" | "Manager" | "Sales"

  const linkStyle = ({ isActive }) => ({
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 14px",
    borderRadius: "8px",
    textDecoration: "none",
    color: isActive ? "#fff" : "#cbd5e1",
    background: isActive ? "#2563eb" : "transparent",
    fontSize: "14.5px",
    fontWeight: "500",
    marginBottom: "6px",
    transition: "0.2s",
  });

  return (
    <aside
      style={{
        width: "250px",
        height: "100vh",
        background: "#020617",
        padding: "16px",
        position: "fixed",
        top: 0,
        left: 0,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* BRAND */}
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ color: "#fff", margin: 0, fontSize: "20px" }}>
          CRM PRO
        </h2>
        <p style={{ color: "#64748b", fontSize: "12px", margin: 0 }}>
          Enterprise CRM
        </p>
      </div>

      {/* MENU */}
      <nav style={{ flexGrow: 1 }}>
        <NavLink to="/dashboard" style={linkStyle}>
          <FaHome /> Dashboard
        </NavLink>

        <NavLink to="/leads" style={linkStyle}>
          <FaUsers /> Leads
        </NavLink>

        <NavLink to="/customers" style={linkStyle}>
          <FaUsers /> Customers
        </NavLink>

        {(role === "Admin" || role === "Manager") && (
          <NavLink to="/customers/add" style={linkStyle}>
            <FaUserPlus /> Add Customer
          </NavLink>
        )}

        <NavLink to="/pipeline" style={linkStyle}>
          <FaColumns /> Pipeline
        </NavLink>

        <NavLink to="/notifications" style={linkStyle}>
          <FaBell /> Notifications
        </NavLink>

        <NavLink to="/activities" style={linkStyle}>
          <FaHistory /> Activity Logs
        </NavLink>

        {(role === "Admin" || role === "Manager") && (
          <NavLink to="/reports" style={linkStyle}>
            <FaChartBar /> Reports
          </NavLink>
        )}

        {role === "Admin" && (
          <NavLink to="/users" style={linkStyle}>
            <FaUsers /> User Management
          </NavLink>
        )}

        <NavLink to="/billing" style={linkStyle}>
          <FaCreditCard /> Billing
        </NavLink>
      </nav>

      {/* USER INFO */}
      <div
        style={{
          borderTop: "1px solid #1e293b",
          paddingTop: "12px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "#e5e7eb",
        }}
      >
        <FaUserCircle size={26} />
        <div>
          <div style={{ fontSize: "14px", fontWeight: 600 }}>
            {user?.name || "User"}
          </div>
          <div style={{ fontSize: "12px", color: "#94a3b8" }}>
            {role || "Sales"}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;