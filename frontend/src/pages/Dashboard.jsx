import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const API_URL = "http://localhost:5000/api/patients";

const Dashboard = () => {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [showDownload, setShowDownload] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    treatment: "",
  });

  const [searchTerm, setSearchTerm] = useState("");

  /* ================= FETCH ================= */
  const fetchPatients = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setPatients(data);
      setError("");
    } catch (err) {
      console.error("Error fetching patients:", err);
      setError("Failed to load patients");
    } finally {
      setLoading(false);
    }
  };

  // ✅ REQUIRED
  useEffect(() => {
    fetchPatients();
  }, []);

  /* ================= FORM ================= */
  const resetForm = () => {
    setForm({ name: "", age: "", gender: "", treatment: "" });
    setEditIndex(null);
    setShowForm(false);
  };

  const handleSubmit = async () => {
    if (!form.name || !form.age || !form.gender || !form.treatment) {
      alert("Fill all fields");
      return;
    }

    try {
      if (editIndex !== null) {
        await fetch(`${API_URL}/${patients[editIndex]._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }

      fetchPatients();
      resetForm();
    } catch (err) {
      console.error("Error saving patient:", err);
    }
  };

  const handleEdit = (index) => {
    setForm(patients[index]);
    setEditIndex(index);
    setShowForm(true);
  };

  const handleDelete = async (index) => {
    try {
      await fetch(`${API_URL}/${patients[index]._id}`, {
        method: "DELETE",
      });
      fetchPatients();
    } catch (err) {
      console.error("Error deleting patient:", err);
    }
  };

  /* ================= VIEW ================= */
  const handleView = (id) => {
    navigate(`/patient/${id}`);
  };

  /* ================= DOWNLOAD ================= */
  const handleDownload = (format) => {
    const data =
      format === "json"
        ? JSON.stringify(patients, null, 2)
        : patients
            .map(
              (p) =>
                `Name: ${p.name}\nAge: ${p.age}\nGender: ${p.gender}\nTreatment: ${p.treatment}\n`
            )
            .join("\n");

    const blob = new Blob([data], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `patients.${format === "json" ? "json" : "txt"}`;
    link.click();
    setShowDownload(false);
  };

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.treatment.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard</h1>

      {/* TOP BUTTONS */}
      <div className="top-buttons">
        <button className="glow-btn" onClick={() => setShowForm(true)}>
          Add Patient
        </button>

        <div className="download-wrapper">
          <button
            className="glow-btn"
            onClick={() => setShowDownload(!showDownload)}
          >
            Download All
          </button>

          {showDownload && (
            <div className="download-menu">
              <button onClick={() => handleDownload("json")}>JSON</button>
              <button onClick={() => handleDownload("txt")}>FHIR</button>
            </div>
          )}
        </div>
      </div>

      {/* MODAL FORM */}
      {showForm && (
        <div className="modal">
          <div className="modal-card">
            <h2>{editIndex !== null ? "Edit Patient" : "Add Patient"}</h2>

            <input
              className="glow-input"
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              className="glow-input"
              type="number"
              placeholder="Age"
              value={form.age}
              onChange={(e) =>
                setForm({ ...form, age: e.target.value })
              }
            />

            <select
              className="glow-input"
              value={form.gender}
              onChange={(e) =>
                setForm({ ...form, gender: e.target.value })
              }
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <input
              className="glow-input"
              placeholder="Treatment"
              value={form.treatment}
              onChange={(e) =>
                setForm({ ...form, treatment: e.target.value })
              }
            />

            <div className="form-buttons">
              <button className="glow-btn" onClick={handleSubmit}>
                {editIndex !== null ? "Update" : "Save"}
              </button>
              <button className="glow-btn" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SEARCH */}
      <input
        className="glow-input"
        placeholder="Search by name or treatment..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* TABLE */}
      <table className="patient-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Treatment</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                Loading patients...
              </td>
            </tr>
          ) : error ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", color: "red" }}>
                {error}
              </td>
            </tr>
          ) : filteredPatients.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No patients found
              </td>
            </tr>
          ) : (
            filteredPatients.map((p, i) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.treatment}</td>
                <td>
                  <button
                    className="action-btn"
                    onClick={() => handleView(p._id)}
                  >
                    View
                  </button>
                  <button
                    className="action-btn"
                    onClick={() => handleEdit(i)}
                  >
                    Edit
                  </button>
                  <button
                    className="action-btn"
                    onClick={() => handleDelete(i)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* LOGOUT */}
      <button
        className="glow-btn"
        style={{ position: "fixed", bottom: "30px", right: "30px" }}
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
