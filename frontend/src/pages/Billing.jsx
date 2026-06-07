import { useState } from "react";
import { createOrder, verifyPayment } from "../services/billingService";

function Billing() {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    try {
      setLoading(true);

      const { data } = await createOrder();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        order_id: data.id,
        name: "CRM SaaS",
        description: "Pro Plan Subscription",
        handler: async function (response) {
          await verifyPayment(response);
          alert("🎉 Subscription Activated");
        },
        theme: {
          color: "#4f46e5",
        },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (err) {
      alert("Payment failed ❌");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* Header */}
        <h1 style={styles.title}>Billing & Subscription</h1>
        <p style={styles.subtitle}>
          Upgrade your plan to unlock premium CRM features
        </p>

        {/* Pricing Card */}
        <div style={styles.card}>
          <h2 style={styles.planName}>Pro Plan</h2>

          <div style={styles.price}>
            ₹999 <span style={styles.perMonth}>/ month</span>
          </div>

          <ul style={styles.features}>
            <li>✔ Unlimited Leads</li>
            <li>✔ Advanced Analytics</li>
            <li>✔ Team Management</li>
            <li>✔ Priority Support</li>
            <li>✔ Export Reports</li>
          </ul>

          <button
            onClick={handlePayment}
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Processing..." : "Upgrade Now"}
          </button>

          <p style={styles.secureNote}>
            🔒 Secure payment powered by Razorpay
          </p>
        </div>

        {/* Footer Note */}
        <p style={styles.footer}>
          Cancel anytime • No hidden charges
        </p>
      </div>
    </div>
  );
}

export default Billing;

/* ---------------- Styles ---------------- */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #eef2ff, #f8fafc)",
    padding: "20px",
  },

  container: {
    width: "100%",
    maxWidth: "500px",
    textAlign: "center",
  },

  title: {
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "8px",
    color: "#111827",
  },

  subtitle: {
    fontSize: "14px",
    color: "#6b7280",
    marginBottom: "24px",
  },

  card: {
    background: "#ffffff",
    borderRadius: "16px",
    padding: "28px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    border: "1px solid #e5e7eb",
  },

  planName: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "10px",
  },

  price: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#4f46e5",
    marginBottom: "20px",
  },

  perMonth: {
    fontSize: "14px",
    color: "#6b7280",
  },

  features: {
    listStyle: "none",
    padding: 0,
    marginBottom: "24px",
    textAlign: "left",
    lineHeight: "1.8",
    color: "#374151",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    transition: "0.3s",
  },

  secureNote: {
    marginTop: "12px",
    fontSize: "12px",
    color: "#6b7280",
  },

  footer: {
    marginTop: "16px",
    fontSize: "12px",
    color: "#9ca3af",
  },
};