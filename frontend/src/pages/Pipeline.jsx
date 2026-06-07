import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUser,
  FaHandshake,
  FaFileAlt,
  FaTrophy,
  FaTimesCircle,
} from "react-icons/fa";
import "./Pipeline.css";

function Pipeline() {
  const [customers, setCustomers] = useState([]);
  const token = localStorage.getItem("token");

  const stages = [
    { name: "Lead", icon: <FaUser />, color: "lead" },
    { name: "Contacted", icon: <FaHandshake />, color: "contacted" },
    { name: "Proposal", icon: <FaFileAlt />, color: "proposal" },
    { name: "Won", icon: <FaTrophy />, color: "won" },
    { name: "Lost", icon: <FaTimesCircle />, color: "lost" },
  ];

  useEffect(() => {
    fetchCustomers();
  }, []);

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
    } catch (err) {
      console.error("Pipeline fetch error:", err);
    }
  };

  const updateStage = async (id, stage) => {
    try {
      await axios.put(
        `http://localhost:5000/api/customers/${id}`,
        { stage },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchCustomers();
    } catch (err) {
      console.error("Stage update failed:", err);
    }
  };

  return (
    <div className="pipeline-page">
      <h2 className="pipeline-title">Sales Pipeline</h2>

      <div className="pipeline-container">
        {stages.map((stage) => (
          <div key={stage.name} className="pipeline-column">
            <div className={`column-header ${stage.color}`}>
              {stage.icon}
              <span>{stage.name}</span>
            </div>

            <div className="column-body">
              {customers
                .filter((customer) => customer.stage === stage.name)
                .map((customer) => (
                  <div
                    key={customer._id}
                    className="customer-card"
                  >
                    <h4>{customer.name}</h4>

                    <p>{customer.email}</p>

                    <select
                      value={customer.stage}
                      onChange={(e) =>
                        updateStage(
                          customer._id,
                          e.target.value
                        )
                      }
                    >
                      {stages.map((s) => (
                        <option
                          key={s.name}
                          value={s.name}
                        >
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pipeline;