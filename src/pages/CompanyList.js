import React, { useState, useMemo, useEffect } from "react";// eslint-disable-line no-unused-vars
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Modal, Button } from "react-bootstrap";

const API_URL = "http://localhost:3005/companies";

export default function CompanyList() {
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("");
  const [location, setLocation] = useState("");
  const [types, setTypes] = useState([]);
  const [favouriteOnly, setFavouriteOnly] = useState(false);
  const [companies, setCompanies] = useState([]);
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole"));
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState({
    name: "",
    sector: "",
    location: "",
    type: "",
    role: "",
    description: "",
    requirements: "", // comma separated
    perks: "", // comma separated
    tags: "", // comma separated
    time: "Just now",
    favourite: false
  });
  const [addError, setAddError] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState(null); // null or company object
  const [editError, setEditError] = useState("");
  const [appliedIds, setAppliedIds] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [detailsCompany, setDetailsCompany] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    setUserRole(role);
    if (role !== "User" && role !== "Admin") {
      navigate("/login");
    }
    // Load applied jobs for user
    if (role === "User") {
      const userEmail = localStorage.getItem("userEmail");
      const applied = JSON.parse(localStorage.getItem(`appliedJobs_${userEmail}`) || "[]");
      setAppliedIds(applied);
      // Load favorites for user
      const favs = JSON.parse(localStorage.getItem(`favorites_${userEmail}`) || "[]");
      setFavoriteIds(favs);
    }
  }, [navigate]);

  // Fetch companies from API
  useEffect(() => {
    setLoading(true);
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setCompanies(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Get unique sectors and locations
  const sectors = useMemo(() => [...new Set(companies.map(c => c.sector))], [companies]);
  const locations = useMemo(() => [...new Set(companies.map(c => c.location))], [companies]);

  // Filtering logic
  const filtered = companies.filter(c => {
    return (
      (!search || c.name.toLowerCase().includes(search.toLowerCase())) &&
      (!sector || c.sector === sector) &&
      (!location || c.location === location) &&
      (types.length === 0 || types.includes(c.type)) &&
      (!favouriteOnly || (userRole === "User" ? favoriteIds.includes(c.id) : c.favourite === true))
    );
  });

  const handleTypeChange = (type) => {
    setTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  // Admin actions
  const handleAddCompany = () => {
    setAddForm({
      name: "",
      sector: "",
      location: "",
      type: "",
      role: "",
      description: "",
      requirements: "",
      perks: "",
      tags: "",
      time: "Just now",
      favourite: false
    });
    setAddError("");
    setShowAddModal(true);
  };
  const handleAddFormChange = e => {
    const { name, value, type, checked } = e.target;
    setAddForm(f => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };
  const handleAddFormSubmit = e => {
    e.preventDefault();
    // Basic validation
    if (!addForm.name || !addForm.sector || !addForm.location || !addForm.type || !addForm.role) {
      setAddError("Please fill in all required fields.");
      return;
    }
    setAddError("");
    // Prepare data
    const newCompany = {
      ...addForm,
      requirements: addForm.requirements.split(",").map(s => s.trim()).filter(Boolean),
      perks: addForm.perks.split(",").map(s => s.trim()).filter(Boolean),
      tags: addForm.tags.split(",").map(s => s.trim()).filter(Boolean),
      favourite: !!addForm.favourite
    };
    // POST to API
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCompany)
    })
      .then(res => res.json())
      .then(data => {
        setCompanies(prev => [...prev, data]);
        setShowAddModal(false);
      })
      .catch(() => setAddError("Failed to add company. Please try again."));
  };

  const handleEditCompany = (company) => {
    setEditForm({
      ...company,
      requirements: company.requirements ? company.requirements.join(", ") : "",
      perks: company.perks ? company.perks.join(", ") : "",
      tags: company.tags ? company.tags.join(", ") : "",
    });
    setEditError("");
    setShowEditModal(true);
  };
  const handleEditFormChange = e => {
    const { name, value, type, checked } = e.target;
    setEditForm(f => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };
  const handleEditFormSubmit = e => {
    e.preventDefault();
    if (!editForm.name || !editForm.sector || !editForm.location || !editForm.type || !editForm.role) {
      setEditError("Please fill in all required fields.");
      return;
    }
    setEditError("");
    const updatedCompany = {
      ...editForm,
      requirements: editForm.requirements.split(",").map(s => s.trim()).filter(Boolean),
      perks: editForm.perks.split(",").map(s => s.trim()).filter(Boolean),
      tags: editForm.tags.split(",").map(s => s.trim()).filter(Boolean),
      favourite: !!editForm.favourite
    };
    fetch(`${API_URL}/${editForm.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedCompany)
    })
      .then(res => res.json())
      .then(data => {
        setCompanies(prev => prev.map(c => c.id === data.id ? data : c));
        setShowEditModal(false);
      })
      .catch(() => setEditError("Failed to update company. Please try again."));
  };

  const handleDeleteCompany = (companyId) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      fetch(`${API_URL}/${companyId}`, { method: "DELETE" })
        .then(() => setCompanies(prev => prev.filter(c => c.id !== companyId)));
    }
  };

  const handleApply = (companyId) => {
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {return;}
    const updated = [...appliedIds, companyId];
    setAppliedIds(updated);
    localStorage.setItem(`appliedJobs_${userEmail}`, JSON.stringify(updated));
  };

  const handleFavorite = (companyId) => {
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {return;}
    let updated;
    if (favoriteIds.includes(companyId)) {
      updated = favoriteIds.filter(id => id !== companyId);
    } else {
      updated = [...favoriteIds, companyId];
    }
    setFavoriteIds(updated);
    localStorage.setItem(`favorites_${userEmail}`, JSON.stringify(updated));
  };

  // Open details modal (ignore clicks on action buttons)
  const handleCardClick = (e, company) => {
    // Prevent if clicking a button or inside a button
    if (e.target.closest("button")) {return;}
    setDetailsCompany(company);
    setShowDetailsModal(true);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <section className="container py-5 flex-grow-1">
        {/* Admin Add Company Button */}
        {userRole === "Admin" && (
          <div className="mb-4 text-end">
            <button className="btn btn-success" onClick={handleAddCompany}>
              <i className="bi bi-plus-circle me-1"></i> Add Company
            </button>
          </div>
        )}
        {/* Add Company Modal (react-bootstrap) */}
        <Modal show={showAddModal} onHide={() => setShowAddModal(false)}>
          <form onSubmit={handleAddFormSubmit}>
            <Modal.Header closeButton>
              <Modal.Title>Add Company</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {addError && <div className="alert alert-danger">{addError}</div>}
              <div className="mb-2">
                <label className="form-label">Name*</label>
                <input className="form-control" name="name" value={addForm.name} onChange={handleAddFormChange} required />
              </div>
              <div className="mb-2">
                <label className="form-label">Sector*</label>
                <input className="form-control" name="sector" value={addForm.sector} onChange={handleAddFormChange} required />
              </div>
              <div className="mb-2">
                <label className="form-label">Location*</label>
                <input className="form-control" name="location" value={addForm.location} onChange={handleAddFormChange} required />
              </div>
              <div className="mb-2">
                <label className="form-label">Type*</label>
                <select className="form-select" name="type" value={addForm.type} onChange={handleAddFormChange} required>
                  <option value="">Select Type</option>
                  <option value="Full-Time">Full-Time</option>
                  <option value="Part-Time">Part-Time</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
              <div className="mb-2">
                <label className="form-label">Role*</label>
                <input className="form-control" name="role" value={addForm.role} onChange={handleAddFormChange} required />
              </div>
              <div className="mb-2">
                <label className="form-label">Description</label>
                <textarea className="form-control" name="description" value={addForm.description} onChange={handleAddFormChange} />
              </div>
              <div className="mb-2">
                <label className="form-label">Requirements (comma separated)</label>
                <input className="form-control" name="requirements" value={addForm.requirements} onChange={handleAddFormChange} />
              </div>
              <div className="mb-2">
                <label className="form-label">Perks (comma separated)</label>
                <input className="form-control" name="perks" value={addForm.perks} onChange={handleAddFormChange} />
              </div>
              <div className="mb-2">
                <label className="form-label">Tags (comma separated)</label>
                <input className="form-control" name="tags" value={addForm.tags} onChange={handleAddFormChange} />
              </div>
              <div className="form-check mb-2">
                <input className="form-check-input" type="checkbox" name="favourite" checked={addForm.favourite} onChange={handleAddFormChange} id="addFavourite" />
                <label className="form-check-label" htmlFor="addFavourite">Favourite</label>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit">Add</Button>
            </Modal.Footer>
          </form>
        </Modal>
        {/* Edit Company Modal (react-bootstrap) */}
        <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
          {editForm && (
            <form onSubmit={handleEditFormSubmit}>
              <Modal.Header closeButton>
                <Modal.Title>Edit Company</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                {editError && <div className="alert alert-danger">{editError}</div>}
                <div className="mb-2">
                  <label className="form-label">Name*</label>
                  <input className="form-control" name="name" value={editForm.name} onChange={handleEditFormChange} required />
                </div>
                <div className="mb-2">
                  <label className="form-label">Sector*</label>
                  <input className="form-control" name="sector" value={editForm.sector} onChange={handleEditFormChange} required />
                </div>
                <div className="mb-2">
                  <label className="form-label">Location*</label>
                  <input className="form-control" name="location" value={editForm.location} onChange={handleEditFormChange} required />
                </div>
                <div className="mb-2">
                  <label className="form-label">Type*</label>
                  <select className="form-select" name="type" value={editForm.type} onChange={handleEditFormChange} required>
                    <option value="">Select Type</option>
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
                <div className="mb-2">
                  <label className="form-label">Role*</label>
                  <input className="form-control" name="role" value={editForm.role} onChange={handleEditFormChange} required />
                </div>
                <div className="mb-2">
                  <label className="form-label">Description</label>
                  <textarea className="form-control" name="description" value={editForm.description} onChange={handleEditFormChange} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Requirements (comma separated)</label>
                  <input className="form-control" name="requirements" value={editForm.requirements} onChange={handleEditFormChange} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Perks (comma separated)</label>
                  <input className="form-control" name="perks" value={editForm.perks} onChange={handleEditFormChange} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Tags (comma separated)</label>
                  <input className="form-control" name="tags" value={editForm.tags} onChange={handleEditFormChange} />
                </div>
                <div className="form-check mb-2">
                  <input className="form-check-input" type="checkbox" name="favourite" checked={editForm.favourite} onChange={handleEditFormChange} id="editFavourite" />
                  <label className="form-check-label" htmlFor="editFavourite">Favourite</label>
                </div>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={() => setShowEditModal(false)}>Cancel</Button>
                <Button variant="primary" type="submit">Save</Button>
              </Modal.Footer>
            </form>
          )}
        </Modal>
        {/* Filters Section */}
        <div className="mb-4">
          <div className="d-flex flex-wrap gap-3 align-items-end">
            {/* Search */}
            <div className="flex-grow-1 min-w-200">
              <input
                type="text"
                className="form-control border-black"
                placeholder="🔍 Search company name..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            {/* Sector Filter */}
            <div className="row g-2">
              <div className="col-6">
                <select
                  className="form-select border-black"
                  value={sector}
                  onChange={e => setSector(e.target.value)}
                >
                  <option value="">All Sectors</option>
                  {sectors.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="col-6">
                <select
                  className="form-select border-black"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                >
                  <option value="">All Locations</option>
                  {locations.map(l => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>
            {/* Type Filter */}
            <div style={{ minWidth: 240 }}>
              <div className="d-flex flex-wrap gap-2">
                {["Internship", "Full-Time", "Part-Time"].map(type => (
                  <div className="form-check" key={type}>
                    <input
                      className="form-check-input border-black"
                      type="checkbox"
                      name="typeFilter"
                      value={type}
                      id={`type-${type}`}
                      checked={types.includes(type)}
                      onChange={() => handleTypeChange(type)}
                    />
                    <label className="form-check-label" htmlFor={`type-${type}`}>{type}</label>
                  </div>
                ))}
              </div>
            </div>
            {/* Favourites Only */}
            {userRole !== "Admin" && (
              <div className="form-check form-switch ms-3">
                <input
                  className="form-check-input border-black"
                  type="checkbox"
                  id="favouriteOnly"
                  checked={favouriteOnly}
                  onChange={e => setFavouriteOnly(e.target.checked)}
                />
                <label className="form-check-label" htmlFor="favouriteOnly">Favourites Only</label>
              </div>
            )}
          </div>
        </div>
        {/* Company Cards */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="row" id="companyList">
            {filtered.length === 0 ? (
              <div className="col-12 text-center py-5">
                <h5 className="text-muted">No companies match your search/filter criteria.</h5>
                <p className="text-secondary">Try adjusting your filters or search terms.</p>
              </div>
            ) : (
              filtered.map((c) => (
                <div className="col-md-4 mb-4" key={c.id}>
                  <div className="card h-100 shadow-sm rounded custom-card" style={{ background: "#fff4e6" }}>
                    <div
                      className="card-body position-relative"
                      style={{ cursor: "pointer" }}
                      onClick={e => handleCardClick(e, c)}
                    >
                      {/* Favorite Icon in top right */}
                      {userRole === "User" && (
                        <button
                          className="btn btn-link p-0 position-absolute"
                          style={{ top: 8, right: 8, fontSize: "1.5rem", color: favoriteIds.includes(c.id) ? "#ffc107" : "#bbb", zIndex: 2 }}
                          title={favoriteIds.includes(c.id) ? "Unfavorite" : "Favorite"}
                          onClick={e => { e.stopPropagation(); handleFavorite(c.id); }}
                          type="button"
                        >
                          {favoriteIds.includes(c.id) ? "★" : "☆"}
                        </button>
                      )}
                      <h5 className="card-title text-prim fw-bold">{c.name}</h5>
                      <p className="card-text mb-1"><strong>Sector:</strong> {c.sector}</p>
                      <p className="card-text mb-1"><strong>Location:</strong> {c.location}</p>
                      <p className="card-text mb-1"><strong>Hiring Type:</strong> {c.type}</p>
                      <p className="card-text mb-1"><strong>Role:</strong> {c.role}</p>
                      <p className="card-text">{c.description}</p>
                      {c.tags.map(tag => (
                        <span key={tag} className="badge" style={{ backgroundColor: "#a259f7", color: "#fff", marginRight: 4 }}>{tag}</span>
                      ))}
                      {/* User Apply Button */}
                      {userRole === "User" && (
                        <div className="mt-3">
                          {appliedIds.includes(c.id) ? (
                            <button className="btn btn-success btn-sm" disabled onClick={e => e.stopPropagation()}>Applied</button>
                          ) : (
                            <button className="btn btn-primary btn-sm" onClick={e => { e.stopPropagation(); handleApply(c.id); }}>Apply</button>
                          )}
                        </div>
                      )}
                      {/* Admin Edit/Delete Buttons */}
                      {userRole === "Admin" && (
                        <div className="mt-3 d-flex gap-2">
                          <button className="btn btn-sm btn-outline-primary" onClick={e => { e.stopPropagation(); handleEditCompany(c); }}>
                            <i className="bi bi-pencil-square"></i> Edit
                          </button>
                          <button className="btn btn-sm btn-outline-danger" onClick={e => { e.stopPropagation(); handleDeleteCompany(c.id); }}>
                            <i className="bi bi-trash"></i> Delete
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="card-footer bg-white text-primary text-end small">
                      <i className="bi bi-clock me-1"></i>{c.time}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </section>
      <Footer />
      {/* Company Details Modal */}
      <Modal show={showDetailsModal} onHide={() => setShowDetailsModal(false)}>
        {detailsCompany && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{detailsCompany.name}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p><strong>Sector:</strong> {detailsCompany.sector}</p>
              <p><strong>Location:</strong> {detailsCompany.location}</p>
              <p><strong>Hiring Type:</strong> {detailsCompany.type}</p>
              <p><strong>Role:</strong> {detailsCompany.role}</p>
              <p><strong>Description:</strong> {detailsCompany.description}</p>
              <p><strong>Requirements:</strong> {detailsCompany.requirements && detailsCompany.requirements.length > 0 ? (
                <ul>{detailsCompany.requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
              ) : "N/A"}</p>
              <p><strong>Perks:</strong> {detailsCompany.perks && detailsCompany.perks.length > 0 ? (
                <ul>{detailsCompany.perks.map((p, i) => <li key={i}>{p}</li>)}</ul>
              ) : "N/A"}</p>
              <div className="mb-2">
                {detailsCompany.tags && detailsCompany.tags.map(tag => (
                  <span key={tag} className="badge" style={{ backgroundColor: "#a259f7", color: "#fff", marginRight: 4 }}>{tag}</span>
                ))}
              </div>
            </Modal.Body>
            <Modal.Footer>
              {userRole === "User" && (
                <>
                  <Button
                    variant={favoriteIds.includes(detailsCompany.id) ? "warning" : "outline-secondary"}
                    onClick={() => handleFavorite(detailsCompany.id)}
                  >
                    {favoriteIds.includes(detailsCompany.id) ? "★ Unfavorite" : "☆ Favorite"}
                  </Button>
                  {appliedIds.includes(detailsCompany.id) ? (
                    <Button variant="success" disabled>Applied</Button>
                  ) : (
                    <Button variant="primary" onClick={() => handleApply(detailsCompany.id)}>Apply</Button>
                  )}
                </>
              )}
              <Button variant="secondary" onClick={() => setShowDetailsModal(false)}>Close</Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </div>
  );
}