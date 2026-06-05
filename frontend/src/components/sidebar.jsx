import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaUserPlus,
  FaColumns,
  FaBell,
  FaHistory,
  FaUserCircle,
} from "react-icons/fa";

function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const linkStyle = ({ isActive }) => ({
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 15px",
    borderRadius: "10px",
    textDecoration: "none",
    color: isActive ? "#fff" : "#cbd5e1",
    background: isActive ? "#2563eb" : "transparent",
    marginBottom: "6px",
    fontSize: "15px",
    fontWeight: "500",
    transition: "0.3s",
  });

  return (
    <div
      style={{
        width: "260px",
        height: "100vh",
        background: "#0f172a",
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
      }}
    >
      <div>
        <div style={{ marginBottom: "30px" }}>
          <h2
            style={{
              color: "#fff",
              margin: 0,
              fontWeight: "700",
            }}
          >
            CRM PRO
          </h2>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "5px",
              fontSize: "13px",
            }}
          >
            Enterprise CRM
          </p>
        </div>

        <NavLink to="/dashboard" style={linkStyle}>
          <FaHome />
          Dashboard
        </NavLink>

        <NavLink to="/leads" style={linkStyle}>
          <FaUsers />
          Leads
        </NavLink>

        <NavLink to="/customers" style={linkStyle}>
          <FaUsers />
          Customers
        </NavLink>

        {/* Admin & Manager */}
        {["Admin", "Manager"].includes(user?.role) && (
          <NavLink to="/customers/add" style={linkStyle}>
            <FaUserPlus />
            Add Customer
          </NavLink>
        )}

        <NavLink to="/pipeline" style={linkStyle}>
          <FaColumns />
          Pipeline
        </NavLink>

        <NavLink to="/notifications" style={linkStyle}>
          <FaBell />
          Notifications
        </NavLink>

        <NavLink to="/activities" style={linkStyle}>
          <FaHistory />
          Activity Logs
        </NavLink>

        {/* Admin Only */}
        {user?.role === "Admin" && (
          <NavLink to="/users" style={linkStyle}>
            <FaUsers />
            User Management
          </NavLink>
        )}

        {/* Admin & Manager */}
        {["Admin", "Manager"].includes(user?.role) && (
          <NavLink to="/reports" style={linkStyle}>
            <FaColumns />
            Reports
          </NavLink>
        )}
      </div>

      <div
        style={{
          borderTop: "1px solid #334155",
          paddingTop: "15px",
          color: "#cbd5e1",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <FaUserCircle size={30} />

          <div>
            <div
              style={{
                fontWeight: "600",
              }}
            >
              {user?.name || "User"}
            </div>

            <div
              style={{
                fontSize: "12px",
                color: "#94a3b8",
              }}
            >
              {user?.role || "Sales"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;