import { useState } from "react";
import axios from "axios";
import { FaPlus } from "react-icons/fa";

function LeadForm({ fetchLeads }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/leads",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setForm({
        name: "",
        email: "",
        phone: "",
      });

      fetchLeads();

      alert("Lead Added Successfully");
    } catch (error) {
      console.log(error);
      alert("Error Adding Lead");
    }
  };

  return (
    <div className="card shadow border-0 mb-4">
      <div className="card-body">

        <h4 className="mb-4">
          Add New Lead
        </h4>

        <form onSubmit={handleSubmit}>
          <div className="row">

            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Name"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="col-md-4">
              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Phone"
                value={form.phone}
                onChange={(e) =>
                  setForm({
                    ...form,
                    phone: e.target.value,
                  })
                }
                required
              />
            </div>

          </div>

          <button
            className="btn btn-primary mt-3"
            type="submit"
          >
            <FaPlus className="me-2" />
            Add Lead
          </button>
        </form>

      </div>
    </div>
  );
}

export default LeadForm;


