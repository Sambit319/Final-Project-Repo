import React, { useState } from "react";// eslint-disable-line no-unused-vars
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Tabs, Tab, Form, Button, Table, Alert } from "react-bootstrap";

const mockQuestions = [
  "Tell me about yourself.",
  "Why do you want to work here?",
  "Describe a challenging situation and how you handled it.",
  "Where do you see yourself in 5 years?",
  "What are your strengths and weaknesses?"
];

const tips = [
  "Research the company and role before your interview.",
  "Practice common interview questions and answers.",
  "Dress appropriately and be on time.",
  "Prepare questions to ask the interviewer.",
  "Follow up with a thank-you email after the interview."
];

export default function Interview() {
  // Experiences state
  const [stories, setStories] = useState([]);
  const [storyForm, setStoryForm] = useState({ name: "", company: "", experience: "" });
  const [storySuccess, setStorySuccess] = useState("");
  // Tracker state
  const [tracker, setTracker] = useState([]);
  const [trackerForm, setTrackerForm] = useState({ company: "", role: "", date: "", notes: "" });
  const [trackerSuccess, setTrackerSuccess] = useState("");

  // Handlers for Experiences
  const handleStoryChange = e => {
    const { name, value } = e.target;
    setStoryForm(f => ({ ...f, [name]: value }));
  };
  const handleStorySubmit = e => {
    e.preventDefault();
    if (!storyForm.name || !storyForm.company || !storyForm.experience) {return;}
    setStories(prev => [storyForm, ...prev]);
    setStoryForm({ name: "", company: "", experience: "" });
    setStorySuccess("Your experience has been submitted!");
    setTimeout(() => setStorySuccess(""), 2000);
  };

  // Handlers for Tracker
  const handleTrackerChange = e => {
    const { name, value } = e.target;
    setTrackerForm(f => ({ ...f, [name]: value }));
  };
  const handleTrackerSubmit = e => {
    e.preventDefault();
    if (!trackerForm.company || !trackerForm.role || !trackerForm.date) {return;}
    setTracker(prev => [trackerForm, ...prev]);
    setTrackerForm({ company: "", role: "", date: "", notes: "" });
    setTrackerSuccess("Interview added!");
    setTimeout(() => setTrackerSuccess(""), 2000);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <section className="container py-5 flex-grow-1">
        <h2 className="mb-4 text-center">Interview Center</h2>
        <Tabs defaultActiveKey="prep" id="interview-tabs" className="mb-4 justify-content-center">
          <Tab eventKey="prep" title="Preparation">
            <div className="mb-4">
              <h4>Common Interview Questions</h4>
              <ul>
                {mockQuestions.map((q, i) => <li key={i}>{q}</li>)}
              </ul>
            </div>
            <div className="mb-4">
              <h4>Tips & Resources</h4>
              <ul>
                {tips.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
            <div>
              <h5>Helpful Links</h5>
              <ul>
                <li><a href="https://leetcode.com/" target="_blank" rel="noopener noreferrer">LeetCode (Coding Practice)</a></li>
                <li><a href="https://www.interviewbit.com/" target="_blank" rel="noopener noreferrer">InterviewBit (Coding Practice)</a></li>
                <li><a href="https://www.geeksforgeeks.org/" target="_blank" rel="noopener noreferrer">GeeksforGeeks (CS Concepts)</a></li>
              </ul>
            </div>
          </Tab>
          <Tab eventKey="exp" title="Experiences">
            <div className="mb-4">
              <h4>Share Your Interview Experience</h4>
              {storySuccess && <Alert variant="success">{storySuccess}</Alert>}
              <Form onSubmit={handleStorySubmit} className="mb-3">
                <div className="row g-2">
                  <div className="col-md-3">
                    <Form.Control name="name" placeholder="Your Name (or Anonymous)" value={storyForm.name} onChange={handleStoryChange} />
                  </div>
                  <div className="col-md-3">
                    <Form.Control name="company" placeholder="Company" value={storyForm.company} onChange={handleStoryChange} />
                  </div>
                  <div className="col-md-6">
                    <Form.Control name="experience" placeholder="Your Experience" value={storyForm.experience} onChange={handleStoryChange} />
                  </div>
                </div>
                <Button type="submit" className="mt-2">Submit</Button>
              </Form>
              <h5>Recent Experiences</h5>
              {stories.length === 0 ? <p className="text-muted">No stories yet.</p> : (
                <ul className="list-group">
                  {stories.map((s, i) => (
                    <li className="list-group-item" key={i}>
                      <strong>{s.name || "Anonymous"}</strong> @ <strong>{s.company}</strong>: {s.experience}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Tab>
          <Tab eventKey="tracker" title="Tracker">
            <div className="mb-4">
              <h4>Add Upcoming Interview</h4>
              {trackerSuccess && <Alert variant="success">{trackerSuccess}</Alert>}
              <Form onSubmit={handleTrackerSubmit} className="mb-3">
                <div className="row g-2">
                  <div className="col-md-3">
                    <Form.Control name="company" placeholder="Company" value={trackerForm.company} onChange={handleTrackerChange} />
                  </div>
                  <div className="col-md-3">
                    <Form.Control name="role" placeholder="Role" value={trackerForm.role} onChange={handleTrackerChange} />
                  </div>
                  <div className="col-md-3">
                    <Form.Control name="date" type="date" value={trackerForm.date} onChange={handleTrackerChange} />
                  </div>
                  <div className="col-md-3">
                    <Form.Control name="notes" placeholder="Notes" value={trackerForm.notes} onChange={handleTrackerChange} />
                  </div>
                </div>
                <Button type="submit" className="mt-2">Add Interview</Button>
              </Form>
              <h5>Upcoming Interviews</h5>
              {tracker.length === 0 ? <p className="text-muted">No interviews added yet.</p> : (
                <Table bordered hover responsive>
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Role</th>
                      <th>Date</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tracker.map((t, i) => (
                      <tr key={i}>
                        <td>{t.company}</td>
                        <td>{t.role}</td>
                        <td>{t.date}</td>
                        <td>{t.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </div>
          </Tab>
        </Tabs>
      </section>
      <Footer />
    </div>
  );
} 