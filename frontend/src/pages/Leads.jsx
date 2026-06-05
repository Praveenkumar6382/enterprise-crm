import { useEffect, useState } from "react";
import axios from "axios";
import LeadForm from "../components/LeadForm";
import "./leads.css";

import {
  FaEdit,
  FaTrash,
  FaUsers,
  FaCheckCircle,
  FaPhoneAlt,
} from "react-icons/fa";

function Leads() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [editingLead, setEditingLead] = useState(null);

  const token = localStorage.getItem("token");

  const fetchLeads = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/leads",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setLeads(res.data.leads || res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/leads/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchLeads();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteLead = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/leads/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchLeads();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const filteredLeads = leads.filter(
    (lead) =>
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">

      {/* Title */}
      <h2 className="mb-4 lead-title">
        Lead Management
      </h2>

      {/* KPI Cards */}
      <div className="row mb-4">

        <div className="col-md-4">
          <div className="card bg-primary text-white shadow lead-kpi-card">
            <div className="card-body text-center">
              <FaUsers size={30} />
              <h5>Total Leads</h5>
              <h2>{leads.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-success text-white shadow lead-kpi-card">
            <div className="card-body text-center">
              <FaCheckCircle size={30} />
              <h5>Won Leads</h5>
              <h2>
                {leads.filter((l) => l.status === "Won").length}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-warning shadow lead-kpi-card">
            <div className="card-body text-center">
              <FaPhoneAlt size={30} />
              <h5>Contacted</h5>
              <h2>
                {leads.filter((l) => l.status === "Contacted").length}
              </h2>
            </div>
          </div>
        </div>

      </div>

      {/* Add Lead Form */}
      <LeadForm fetchLeads={fetchLeads} />

      {/* Search */}
      <div className="card shadow border-0 mb-4 lead-search">
        <div className="card-body">
          <input
            type="text"
            className="form-control"
            placeholder="Search Leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="card shadow border-0 lead-card">
        <div className="card-body">

          <h4 className="mb-3">Lead List</h4>

          <div className="table-responsive">
            <table className="table table-hover align-middle lead-table">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead._id}>
                    <td>{lead.name}</td>
                    <td>{lead.email}</td>
                    <td>{lead.phone}</td>

                    <td>
                      <select
                        className="form-select"
                        value={lead.status}
                        onChange={(e) =>
                          updateStatus(lead._id, e.target.value)
                        }
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Won">Won</option>
                        <option value="Lost">Lost</option>
                      </select>
                    </td>

                    <td>
                      <button className="btn btn-warning btn-sm me-2"
                      onClick={() => setEditingLead(lead)}
                      >
                        <FaEdit />
                        </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteLead(lead._id)}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Leads;