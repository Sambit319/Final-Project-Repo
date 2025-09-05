import React, { useEffect, useState, useMemo } from "react";// eslint-disable-line no-unused-vars
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3005/companies";

export default function AppliedJobs() {
  const [companies, setCompanies] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    if (role !== "User") {
      navigate("/login");
      return;
    }
    const userEmail = localStorage.getItem("userEmail");
    const applied = JSON.parse(localStorage.getItem(`appliedJobs_${userEmail}`) || "[]");
    setAppliedIds(applied);
    setLoading(true);
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setCompanies(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [navigate]);

  const appliedCompanies = useMemo(
    () => companies.filter(c => appliedIds.includes(c.id)),
    [companies, appliedIds]
  );

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <section className="container py-5 flex-grow-1">
        <h2 className="mb-4">Applied Jobs</h2>
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : appliedCompanies.length === 0 ? (
          <div className="text-center py-5">
            <h5 className="text-muted">You have not applied to any jobs yet.</h5>
          </div>
        ) : (
          <div className="row">
            {appliedCompanies.map(c => (
              <div className="col-md-4 mb-4" key={c.id}>
                <div className="card h-100 shadow-sm rounded border-0 custom-card">
                  <div className="card-body position-relative">
                    <h5 className="card-title text-prim fw-bold">{c.name}</h5>
                    <p className="card-text mb-1"><strong>Sector:</strong> {c.sector}</p>
                    <p className="card-text mb-1"><strong>Location:</strong> {c.location}</p>
                    <p className="card-text mb-1"><strong>Hiring Type:</strong> {c.type}</p>
                    <p className="card-text mb-1"><strong>Role:</strong> {c.role}</p>
                    <p className="card-text">{c.description}</p>
                    {c.tags.map(tag => (
                      <span key={tag} className="badge bg-primary me-1 small">{tag}</span>
                    ))}
                  </div>
                  <div className="card-footer bg-white text-primary text-end small">
                    <i className="bi bi-clock me-1"></i>{c.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
} 