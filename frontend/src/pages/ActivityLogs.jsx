import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaHistory,
  FaUserCircle,
  FaClock,
} from "react-icons/fa";

function ActivityLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/activities"
      );

      setLogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      {/* Header */}
      <div
        style={{
          marginBottom: "25px",
        }}
      >
        <h2
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "5px",
          }}
        >
          <FaHistory />
          Activity Logs
        </h2>

        <p
          style={{
            color: "#64748b",
          }}
        >
          Track all CRM actions and history.
        </p>
      </div>

      {logs.length === 0 ? (
        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "12px",
            textAlign: "center",
          }}
        >
          No activity found.
        </div>
      ) : (
        logs.map((log) => (
          <div
            key={log._id}
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "18px",
              marginBottom: "15px",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.05)",
              borderLeft:
                "4px solid #2563eb",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h4
                  style={{
                    margin: 0,
                    color: "#0f172a",
                  }}
                >
                  {log.action}
                </h4>

                <p
                  style={{
                    marginTop: "8px",
                    color: "#475569",
                  }}
                >
                  {log.details}
                </p>
              </div>

              <FaUserCircle
                size={32}
                color="#94a3b8"
              />
            </div>

            <div
              style={{
                marginTop: "12px",
                display: "flex",
                gap: "20px",
                fontSize: "13px",
                color: "#64748b",
              }}
            >
              <span>
                📁 {log.module}
              </span>

              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                <FaClock />
                {new Date(
                  log.createdAt
                ).toLocaleString()}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ActivityLogs;