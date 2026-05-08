import React, { useState } from "react";
import AddProjectForm from "./components/AddProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "E-Commerce Ordering System", description: "A full-stack online store where customers can browse products, add items to cart, and complete purchases with secure payment processing." },
    { id: 2, title: "Car Dealership Website", description: "A dealership platform showcasing available vehicles with detailed specs, pricing, and an online inquiry form for test drives." },
    { id: 3, title: "Restaurant Menu Management", description: "A web application for restaurants to display menus, manage special offers, take online orders, and handle customer reservations." },
    { id: 4, title: "Social Media Dashboard", description: "A personal dashboard to view and manage social media accounts, schedule posts, and track engagement metrics across platforms." },
    { id: 5, title: "Weather Forecast Application", description: "A weather app that displays current conditions, hourly forecasts, and weekly predictions with location-based weather data integration." },
    { id: 6, title: "Task Management Application", description: "A productivity tool for creating, organizing, and tracking tasks with features like deadlines, priorities, and team collaboration." },
    { id: 7, title: "Online Booking System", description: "A booking platform for hotels, appointments, or event reservations with calendar view, availability checking, and automated confirmations." },
    { id: 8, title: "Photo Gallery Website", description: "A portfolio website featuring an interactive image gallery with filtering, lightbox functionality, and user comments on photos." }
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects([...projects, { ...project, id: Date.now() }]);
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Project Showcaser</h1>
      <div className="soft-card">
        <AddProjectForm addProject={addProject} />
      </div>
      <div className="soft-card project-section">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <ProjectList projects={filteredProjects} onDelete={deleteProject} />
      </div>
    </div>
  );
}

export default App;
