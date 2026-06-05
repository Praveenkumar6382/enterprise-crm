import { useEffect, useState } from "react";
import axios from "axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

function Reports() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/reports", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchReports();
  }, []);

  if (!data) return <h3>Loading reports...</h3>;

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff6b6b"];

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Reports Dashboard</h2>

      {/* SUMMARY CARDS */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div className="card">
          <h3>Total Leads</h3>
          <h1>{data.summary.totalLeads}</h1>
        </div>

        <div className="card">
          <h3>Won Deals</h3>
          <h1>{data.summary.wonDeals}</h1>
        </div>

        <div className="card">
          <h3>Conversion Rate</h3>
          <h1>{data.summary.conversionRate}%</h1>
        </div>
      </div>

      {/* LEADS BY STATUS */}
      <h3 style={{ marginTop: "40px" }}>Leads by Status</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data.breakdown.leadsByStatus}>
          <XAxis dataKey="_id" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>

      {/* CUSTOMERS BY STAGE */}
      <h3 style={{ marginTop: "40px" }}>Customers by Stage</h3>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data.breakdown.customersByStage}
            dataKey="count"
            nameKey="_id"
            cx="50%"
            cy="50%"
            outerRadius={120}
            label
          >
            {data.breakdown.customersByStage.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* SIMPLE CSS */}
      <style>{`
        .card {
          flex: 1;
          padding: 20px;
          background: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          text-align: center;
        }
      `}</style>
    </div>
  );
}

export default Reports;