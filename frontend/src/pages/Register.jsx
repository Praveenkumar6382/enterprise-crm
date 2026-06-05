import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

import {
  FaUserPlus,
  FaUser,
  FaEnvelope,
  FaLock,
  FaBuilding,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Register() {
  const [tenantId, setTenantId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          tenantId,
          name,
          email,
          password,
          role,
        }
      );

      alert(response.data.message);

      setTenantId("");
      setName("");
      setEmail("");
      setPassword("");
      setRole("Admin");

    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ width: "500px" }}
      >
        <h2 className="text-center text-success mb-4">
          <FaUserPlus className="me-2" />
          CRM Registration
        </h2>

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label">
              <FaBuilding className="me-2" />
              Tenant ID
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Tenant ID"
              value={tenantId}
              onChange={(e) => setTenantId(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              <FaUser className="me-2" />
              Name
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              <FaEnvelope className="me-2" />
              Email
            </label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              <FaLock className="me-2" />
              Password
            </label>

            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span
                className="input-group-text"
                style={{ cursor: "pointer" }}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label">Role</label>
            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="Sales">Sales</option>
            </select>
          </div>

          <button type="submit" className="btn btn-success w-100">
            <FaUserPlus className="me-2" />
            Register
          </button>
        </form>

        <div className="text-center mt-3">
          <Link to="/">Already have an account? Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;