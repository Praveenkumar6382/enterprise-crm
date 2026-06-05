import { Link } from "react-router-dom";
import { FaUsers, FaUserPlus, FaColumns } from "react-icons/fa";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "15px",
        padding: "10px",
        background: "#222",
        color: "#fff",
      }}
    >
      <Link to="/leads">Leads</Link>
      <Link to="/customers">Customers</Link>
      <Link to="/customers/add">
        <FaUserPlus /> Add
      </Link>
      <Link to="/pipeline">
        <FaColumns /> Pipeline
      </Link>
    </nav>
  );
}

export default Navbar;

