import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaBell,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/notifications"
      );

      setNotifications(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const markAsRead = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/notifications/${id}/read`
      );

      fetchNotifications();
    } catch (err) {
      console.log(err);
    }
  };

  const unreadCount = notifications.filter(
    (n) => !n.isRead
  ).length;

  return (
    <div style={{ padding: "20px" }}>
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
          <FaBell />
          Notifications
        </h2>

        <p
          style={{
            color: "#64748b",
          }}
        >
          You have {unreadCount} unread notifications
        </p>
      </div>

      {notifications.length === 0 ? (
        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          No notifications found.
        </div>
      ) : (
        notifications.map((item) => (
          <div
            key={item._id}
            style={{
              background: item.isRead
                ? "#fff"
                : "#eff6ff",
              borderLeft: item.isRead
                ? "4px solid #cbd5e1"
                : "4px solid #2563eb",
              borderRadius: "12px",
              padding: "18px",
              marginBottom: "15px",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.05)",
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
                  {item.message}
                </h4>

                <div
                  style={{
                    marginTop: "10px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#64748b",
                    fontSize: "13px",
                  }}
                >
                  <FaClock />
                  {new Date(
                    item.createdAt
                  ).toLocaleString()}
                </div>
              </div>

              {!item.isRead && (
                <button
                  onClick={() =>
                    markAsRead(item._id)
                  }
                  style={{
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    padding:
                      "8px 14px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <FaCheckCircle />
                  Mark Read
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Notifications;