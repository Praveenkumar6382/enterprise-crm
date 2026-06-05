import { useEffect, useState } from "react";
import axios from "axios";

function CustomerForm({ fetchCustomers, editingCustomer, setEditingCustomer }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [stage, setStage] = useState("Lead");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (editingCustomer) {
      setName(editingCustomer.name);
      setEmail(editingCustomer.email);
      setPhone(editingCustomer.phone);
      setStage(editingCustomer.stage);
    }
  }, [editingCustomer]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingCustomer) {
        // UPDATE
        await axios.put(
          `http://localhost:5000/api/customers/${editingCustomer._id}`,
          { name, email, phone, stage },
          { headers: { Authorization: token } }
        );
      } else {
        // CREATE
        await axios.post(
          "http://localhost:5000/api/customers",
          { name, email, phone, stage },
          { headers: { Authorization: token } }
        );
      }

      setName("");
      setEmail("");
      setPhone("");
      setStage("Lead");
      setEditingCustomer(null);

      fetchCustomers();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="table-wrapper mb-3">
      <form className="p-3" onSubmit={handleSubmit}>
        <h4>{editingCustomer ? "Edit Customer" : "Add Customer"}</h4>

        <input
          className="form-control mb-2"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="form-control mb-2"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <select
          className="form-control mb-3"
          value={stage}
          onChange={(e) => setStage(e.target.value)}
        >
          <option>Lead</option>
          <option>Contacted</option>
          <option>Proposal</option>
          <option>Won</option>
          <option>Lost</option>
        </select>

        <button className="btn btn-primary me-2" type="submit">
          {editingCustomer ? "Update" : "Add"}
        </button>

        {editingCustomer && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setEditingCustomer(null)}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default CustomerForm;