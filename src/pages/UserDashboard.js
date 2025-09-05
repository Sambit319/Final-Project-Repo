import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const name = localStorage.getItem("loggedInUser");
    const userEmail = localStorage.getItem("userEmail");

    if (!name || !userEmail) {
      navigate("/login");
    } else {
      setUserName(name);
    }
    setLoading(false);
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8080/auth/logout",
        {},
        { withCredentials: true }
      );

      if (response.data.success) {
        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userRole");
        navigate("/login");
      } else {
        alert("Logout failed. Please try again.");
      }
    } catch (error) {
      console.error("Logout error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  if (loading) {
    return <div className="text-center mt-5">Loading dashboard...</div>;
  }

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: "#f8f9fa" }}>
      <Navbar logout={handleLogout} />

      <section
        className="hero text-white text-center py-5"
        style={{ background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)" }}
      >
        <div className="container">
          <h1 className="display-4" id="welcomeMessage">
            Welcome{userName && `, ${userName}`}
          </h1>
          <p className="lead">
            Explore top companies, apply for jobs, and attend virtual sessions – all in one place!
          </p>
        </div>
      </section>

      <section id="highlights" className="event-highlights py-5 bg-light flex-grow-1">
        <div className="container">
          <h2 className="text-center mb-4">Your Dashboard Highlights</h2>
          <div className="row text-center">
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4">
                <h3>100+ Companies</h3>
                <p>Connect with top recruiters</p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <Link to="/live-sessions" className="card shadow-sm p-4 d-block text-decoration-none text-dark">
                <h3>Live Events</h3>
                <p>Join sessions and workshops</p>
              </Link>
            </div>
            <div className="col-md-4 mb-3">
              <Link to="/job-applications" className="card shadow-sm p-4 d-block text-decoration-none text-dark">
                <h3>Job Applications</h3>
                <p>Apply and track your status</p>
              </Link>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4">
                <h3>Saved Jobs</h3>
                <p>Bookmark jobs you're interested in</p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4">
                <h3>Resume Tips</h3>
                <p>Get tips to improve your resume</p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4">
                <h3>Support</h3>
                <p>Need help? Contact our support team</p>
              </div>
            </div>
          </div>

          <div id="contentArea" className="border p-3 bg-light">
            {/* Optional static or dynamic content */}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
