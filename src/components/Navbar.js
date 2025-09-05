import React, { useEffect, useState } from "react";// eslint-disable-line no-unused-vars
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Dropdown } from "react-bootstrap";

export default function Navbar() {
  const [userRole, setUserRole] = useState(null);
  const [profileInfo, setProfileInfo] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setUserRole(localStorage.getItem("userRole"));
    // Listen for storage changes (e.g., login/logout in other tabs)
    const handleStorage = () => setUserRole(localStorage.getItem("userRole"));
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    // Set profile info for dropdown
    if (userRole === "User" || userRole === "Admin") {
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const name = localStorage.getItem("loggedInUser");
      const email = localStorage.getItem("userEmail");
      const role = localStorage.getItem("userRole");
      const user = users.find(u => u.name === name && u.email === email && u.role === role);
      setProfileInfo(user ? user : { name, email, role });
    } else {
      setProfileInfo(null);
    }
  }, [userRole]);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    setUserRole(null);
    navigate("/"); // Redirect to home page on logout
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      {location.pathname === '/dashboard' && <div className="container mt-3 text-end">
        <button className="btn btn-outline-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>}
      <div className="container">
        {/* Brand: Only clickable if not logged in */}
        {userRole === "Admin" || userRole === "User" ? (
          <span className="navbar-brand" style={{ cursor: "default", color: "#fff", opacity: 0.7 }}>JobFair 2025</span>
        ) : (
          <Link className="navbar-brand" to="/">JobFair 2025</Link>
        )}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav align-items-center ms-auto">
            {userRole === "Admin" && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin-dashboard">Admin Dashboard</Link>
              </li>
            )}
            {userRole === "User" && (
              <li className="nav-item">
                <Link className="nav-link" to="/dashboard">User Dashboard</Link>
              </li>
            )}
            {(userRole === "User" || userRole === "Admin") && (
              <li className="nav-item">
                <Link className="nav-link" to="/companies">Companies</Link>
              </li>
            )}
            {userRole === "User" && (
              <li className="nav-item">
                <Link className="nav-link" to="/applied-jobs">Applied Jobs</Link>
              </li>
            )}
            {userRole === "User" && (
              <li className="nav-item">
                <Link className="nav-link" to="/interview">Interview</Link>
              </li>
            )}
            {/* Hide Login link on Register, Login, User Dashboard, Company List, Applied Jobs, and Admin Dashboard pages */}
            {location.pathname !== "/register" && location.pathname !== "/login" && location.pathname !== "/dashboard" && location.pathname !== "/companies" && location.pathname !== "/applied-jobs" && location.pathname !== "/admin-dashboard" && (
              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>
            )}
            {/* Profile dropdown always at the rightmost */}
            {(userRole === "User" || userRole === "Admin") && profileInfo && (
              <li className="nav-item ms-auto">
                <Dropdown align="end">
                  <Dropdown.Toggle variant="outline-light" id="profile-dropdown" className="ms-3">
                    <i className="bi bi-person-circle me-1"></i> Profile
                  </Dropdown.Toggle>
                  <Dropdown.Menu className="dropdown-menu-end">
                    <div className="px-3 py-2" style={{ minWidth: 220 }}>
                      <div className="text-center mb-2">
                        <i className="bi bi-person-circle" style={{ fontSize: "2rem", color: "#0d6efd" }}></i>
                      </div>
                      <div className="mb-1"><strong>Name:</strong> {profileInfo.name}</div>
                      <div className="mb-1"><strong>Email:</strong> {profileInfo.email}</div>
                      <div className="mb-1"><strong>Role:</strong> {profileInfo.role}</div>
                      {profileInfo.contactNumber && <div className="mb-1"><strong>Contact:</strong> {profileInfo.contactNumber}</div>}
                      <Dropdown.Divider />
                      <button className="btn btn-danger w-100" onClick={handleLogout}>Logout</button>
                    </div>
                  </Dropdown.Menu>
                </Dropdown>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
} 