import {
  ResponsiveContainer,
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
  CartesianGrid,
  Legend,
} from "recharts";

import {
  FaUsers,
  FaHandshake,
  FaRupeeSign,
  FaChartLine,
} from "react-icons/fa";

import "./dashboard.css";

function Dashboard() {
  const totalLeads = 120;
  const wonDeals = 35;
  const revenue = 450000;
  const monthlyGrowth = 18;

  const leadData = [
    { month: "Jan", leads: 20 },
    { month: "Feb", leads: 35 },
    { month: "Mar", leads: 40 },
    { month: "Apr", leads: 60 },
    { month: "May", leads: 80 },
    { month: "Jun", leads: 120 },
  ];

  const dealData = [
    { name: "Won", value: 35 },
    { name: "Lost", value: 15 },
    { name: "Pending", value: 70 },
  ];

  const COLORS = ["#198754", "#dc3545", "#0d6efd"];

  return (
    <div className="container mt-4 dashboard">

      <h1 className="dashboard-title">
        CRM Dashboard Analytics
      </h1>

      {/* KPI CARDS */}
      <div className="row mb-4">

        <div className="col-md-3 mb-3">
          <div className="card kpi-card bg-primary text-white">
            <FaUsers size={36} />
            <h6>Total Leads</h6>
            <h2>{totalLeads}</h2>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card kpi-card bg-success text-white">
            <FaHandshake size={36} />
            <h6>Won Deals</h6>
            <h2>{wonDeals}</h2>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card kpi-card bg-warning">
            <FaRupeeSign size={36} />
            <h6>Revenue</h6>
            <h2>₹{revenue}</h2>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card kpi-card bg-info text-white">
            <FaChartLine size={36} />
            <h6>Monthly Growth</h6>
            <h2>{monthlyGrowth}%</h2>
          </div>
        </div>

      </div>

      {/* CHARTS */}
      <div className="row">

        <div className="col-md-6 mb-4">
          <div className="card chart-card">
            <h4>Lead Growth</h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={leadData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="leads" fill="#0d6efd" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card chart-card">
            <h4>Deal Status</h4>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dealData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {dealData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      <div className="row">
        <div className="col-md-12">
          <div className="card chart-card">
            <h4>Revenue Trend</h4>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={leadData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="leads"
                  stroke="#198754"
                  strokeWidth={4}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;