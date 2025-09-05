import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import CompanyList from "../pages/CompanyList";
import { MemoryRouter } from "react-router-dom";

const mockJobs = [{
  id: 3,
  name: "HDFC Bank",
  sector: "Finance",
  location: "Mumbai",
  type: "Full-Time",
  role: "Relationship Manager",
  description: "Manage customer accounts and sell banking products.",
  requirements: [
    "Bachelor's degree in Finance",
    "Good communication & interpersonal skills"
  ],
  perks: [
    "Sales incentives",
    "On-the-job training"
  ],
  tags: [
    "#HiringNow",
    "#SalesRole",
    "#TargetBased",
    "#MBAPreferred"
  ],
  time: "6 days ago",
  favourite: false
},
{
  id: 4,
  name: "Wipro",
  sector: "IT",
  location: "Hyderabad",
  type: "Part-Time",
  role: "Tech Support Executive",
  description: "Provide tech support for domestic and international clients.",
  requirements: [
    "Basic IT knowledge",
    "Strong verbal communication",
    "Willingness to work shifts"
  ],
  perks: [
    "Night shift allowance",
    "Remote options"
  ],
  tags: [
    "#Remote",
    "#NightShift",
    "#VoiceProcess",
    "#WalkInDrive"
  ],
  time: "3 days ago",
  favourite: false
},
{
  id: 5,
  name: "Amazon",
  sector: "E-Commerce",
  location: "Bangalore",
  type: "Full-Time",
  role: "Data Analyst",
  description: "Analyze large datasets to identify customer behavior trends.",
  requirements: [
    "SQL, Excel, Tableau",
    "Statistical knowledge",
    "Strong communication skills"
  ],
  perks: [
    "Stock options",
    "Health insurance"
  ],
  tags: [
    "#UrgentHiring",
    "#WorkFromHome",
    "#Analytics"
  ],
  time: "1 day ago",
  favourite: false
},
{
  id: 6,
  name: "BYJU'S",
  sector: "EdTech",
  location: "Delhi",
  type: "Full-Time",
  role: "Business Development Associate",
  description: "Promote BYJU'S courses through direct, consultative sales to students and parents.",
  requirements: [
    "Any graduation",
    "Good persuasion skills"
  ],
  perks: [
    "High incentives",
    "Travel allowances"
  ],
  tags: [
    "#TargetBased",
    "#FreshersWelcome",
    "#FieldWork"
  ],
  time: "4 days ago",
  favourite: false
},
{
  id: 7,
  name: "Cognizant",
  sector: "IT",
  location: "Chennai",
  type: "Internship",
  role: "QA Automation Intern",
  description: "Assist in automation testing of enterprise web applications.",
  requirements: [
    "Basic knowledge of testing tools",
    "Good understanding of SDLC"
  ],
  perks: [
    "Mentorship",
    "Hands-on experience",
    "Certificate"
  ],
  tags: [
    "#Remote",
    "#LearningOpportunity"
  ],
  time: "3 days ago",
  favourite: false
}];

beforeEach(() => {
  localStorage.setItem("userRole", "User");
  localStorage.setItem("userEmail", "test@example.com");
  localStorage.setItem("appliedJobs_test@example.com", JSON.stringify([]));
  localStorage.setItem("favorites_test@example.com", JSON.stringify([]));
  
  global.fetch = jest.fn(() =>
    Promise.resolve({ json: () => Promise.resolve(mockJobs) })
  );
});
afterEach(() =>{
  jest.resetAllMocks();
  localStorage.clear();
} );

test("filters jobs and displays full JobCard content", async () => {
  render(
    <MemoryRouter>
      <CompanyList />
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(screen.getByText(/Relationship Manager/)).toBeInTheDocument();
    expect(screen.getByText(/QA Automation Intern/)).toBeInTheDocument();
    expect(screen.getByText(/Data Analyst/)).toBeInTheDocument();
    expect(screen.getByText(/Tech Support Executive/)).toBeInTheDocument();
    expect(screen.getByText(/Business Development Associate/)).toBeInTheDocument();
  });

  fireEvent.change(screen.getByTestId("location-filter"), {
    target: { value: "Chennai" }
  });
  fireEvent.change(screen.getByTestId("sector-filter"), {
    target: { value: "IT" }
  });

  expect(screen.getByText(/QA Automation Intern/)).toBeInTheDocument();
  expect(screen.queryByText(/Relationship Manager/)).not.toBeInTheDocument();
  expect(screen.queryByText(/Data Analyst/)).not.toBeInTheDocument();
  expect(screen.queryByText(/Tech Support Executive/)).not.toBeInTheDocument();
  expect(screen.queryByText(/Business Development Associate/)).not.toBeInTheDocument();
});
