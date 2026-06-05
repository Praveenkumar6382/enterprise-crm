import { useEffect, useState } from "react";
import axios from "axios";
import "./Customers.css";

function Customers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/customers", {
        headers: { Authorization: localStorage.getItem("token") },
      })
      .then((res) => setCustomers(res.data))
      .catch(console.log);
  }, []);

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
            {customers.map((customer) => (
              <tr key={customer._id}>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>
                  <span className={`badge ${customer.stage.toLowerCase()}`}>
                    {customer.stage}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;