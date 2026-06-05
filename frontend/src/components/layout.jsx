import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { FaBell, FaUserCircle } from "react-icons/fa";

function Layout() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          marginLeft: "260px",
          width: "calc(100% - 260px)",
          minHeight: "100vh",
          background: "#f8fafc",
        }}
      >
        {/* Top Navbar */}
        <div
          style={{
            height: "70px",
            background: "#fff",
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 25px",
          }}
        >
          <h3 style={{ margin: 0 }}>
            Enterprise CRM
          </h3>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <FaBell size={18} />
            <FaUserCircle size={28} />
          </div>
        </div>

        {/* Page Content */}
        <div style={{ padding: "25px" }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;