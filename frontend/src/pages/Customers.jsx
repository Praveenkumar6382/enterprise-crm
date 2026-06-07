import { useEffect, useState } from "react";
import axios from "axios";
import "./Customers.css";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/customers",
          {
            headers: {
               Authorization: `Bearer ${token}`,
            },
          }
        );

        setCustomers(res.data || []);
      } catch (error) {
        console.error("Failed to load customers:", error);
      }
    };

    fetchCustomers();
  }, [token]);

  return (
    <div className="customers-container">
      <h2 className="title">Customers</h2>

      <div className="table-wrapper">
        <table className="customers-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Stage</th>
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-state">
                  No customers found
                </td>
              </tr>
            ) : (
              customers.map(({ _id, name, email, phone, stage }) => (
                <tr key={_id}>
                  <td>{name}</td>
                  <td>{email}</td>
                  <td>{phone}</td>
                  <td>
                    <span className={`badge ${stage?.toLowerCase()}`}>
                      {stage}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;