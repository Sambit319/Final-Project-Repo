import React, { useEffect, useState } from "react";// eslint-disable-line no-unused-vars
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  const [countdown, setCountdown] = useState("Loading...");

  useEffect(() => {
    const eventDate = new Date("July 15, 2025 10:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const timeLeft = eventDate - now;
      if (timeLeft < 0) {
        setCountdown("The event has started!");
        clearInterval(interval);
        return;
      }
      const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
      const seconds = Math.floor((timeLeft / 1000) % 60);
      setCountdown(`${days}D ${hours}H ${minutes}M ${seconds}S`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      {/* Hero Section */}
      <section className="hero text-white text-center py-5" style={{ background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)" }}>
        <div className="container">
          <h1 className="display-3 mb-3">Welcome to JobFair 2025</h1>
          <p className="lead mb-4">Your gateway to top companies, live sessions, and career opportunities!</p>
          <a href="/register" className="btn btn-light btn-lg mt-3">Register Now</a>
        </div>
      </section>
      {/* Event Highlights */}
      <section id="highlights" className="event-highlights py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4">Event Highlights</h2>
          <div className="row text-center">
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4">
                <h3>100+ Companies</h3>
                <p>Top tech and business firms participating</p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4">
                <h3>50+ Events</h3>
                <p>Live sessions, Q&A, and workshops</p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4">
                <h3>1000+ Jobs</h3>
                <p>Across multiple domains and locations</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Countdown Timer Section */}
      <section className="countdown-timer text-center py-5 bg-dark text-white">
        <div className="container">
          <h2 className="mb-4">Next Virtual Job Fair Starts In:</h2>
          <h3 className="display-5 fw-bold">{countdown}</h3>
        </div>
      </section>
      {/* Testimonials */}
      <section id="testimonials" className="testimonials py-5">
        <div className="container">
          <h2 className="text-center mb-4">What Participants Say</h2>
          <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
              <div className="carousel-item active text-center">
                <blockquote className="blockquote">
                  <p className="mb-4">“I got hired through this fair! Seamless experience.”</p>
                  <footer className="blockquote-footer">Anita Sharma, Developer</footer>
                </blockquote>
              </div>
              <div className="carousel-item text-center">
                <blockquote className="blockquote">
                  <p className="mb-4">“It connected me with top companies in my field.”</p>
                  <footer className="blockquote-footer">Rahul Mehta, Data Analyst</footer>
                </blockquote>
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
} 