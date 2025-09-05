import React from "react";// eslint-disable-line no-unused-vars
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

// Utility to render App at a specific route
const renderWithRoute = (route) => {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>
  );
};

describe("App Routing", () => {
  test("renders Home component at /", () => {
    renderWithRoute("/");
    expect(screen.getByText(/Welcome to JobFair 2025/i)).toBeInTheDocument();
  });

  test("renders Login component at /login", () => {
    renderWithRoute("/login");
    expect(screen.getByRole("heading", { name: /Login/i })).toBeInTheDocument();
  });

  test("renders Register component at /register", () => {
    renderWithRoute("/register");
    expect(screen.getByRole("heading", { name: /Register/i })).toBeInTheDocument();
  });

  test("renders UserDashboard at /dashboard", () => {
    localStorage.setItem("userRole", "User");
    localStorage.setItem("loggedInUser", "Test User");
    localStorage.setItem("users", JSON.stringify([{ name: "Test User", role: "User" }]));
    renderWithRoute("/dashboard");
    expect(screen.getByText(/Your Dashboard Highlights/i)).toBeInTheDocument();
  });

  test("renders AdminDashboard at /admin-dashboard", () => {
    localStorage.setItem("userRole", "Admin");
    localStorage.setItem("loggedInUser", "Admin User");
    localStorage.setItem("users", JSON.stringify([{ name: "Admin User", role: "Admin" }]));
    renderWithRoute("/admin-dashboard");
    expect(screen.getByText(/Admin Overview/i)).toBeInTheDocument();
  });

  test("renders CompanyList at /companies", () => {
    localStorage.setItem("userRole", "User");
    localStorage.setItem("userEmail", "test@example.com");
    renderWithRoute("/companies");
    expect(screen.getByPlaceholderText(/Search company name/i)).toBeInTheDocument();
  });

  test("renders AppliedJobs at /applied-jobs", () => {
    localStorage.setItem("userRole", "User");
    localStorage.setItem("userEmail", "test@example.com");
    renderWithRoute("/applied-jobs");
    expect(screen.getAllByText(/Applied Jobs/i)[0]).toBeInTheDocument();

  });

  test("renders Interview page at /interview", () => {
    renderWithRoute("/interview");
    expect(screen.getByText(/Interview Center/i)).toBeInTheDocument();
  });
});
