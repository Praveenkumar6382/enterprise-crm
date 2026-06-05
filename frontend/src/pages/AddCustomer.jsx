import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaUserPlus,
} from "react-icons/fa";
import "./AddCustomer.css";

function AddCustomer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5000/api/customers",
      { name, email, phone },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
      }
    );

    navigate("/customers");
  };

  return (
    <div className="add-page">
      <form className="add-card" onSubmit={handleSubmit}>
        <h2 className="form-title">
          <FaUserPlus className="title-icon" />
          Add Customer
        </h2>
        <p className="form-subtitle">
          Fill the details to create a new customer
        </p>

        <div className="input-group">
          <FaUser className="input-icon" />
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <FaEnvelope className="input-icon" />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <FaPhone className="input-icon" />
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          <FaUserPlus />
          Add Customer
        </button>
      </form>
    </div>
  );
}

export default AddCustomer;