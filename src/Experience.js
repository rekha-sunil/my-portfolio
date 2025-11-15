import React from "react";

const experienceData = [
  {
    role: "Intern – Frontend Developer",
    company: "NextEraAI",
    duration: "May 2025 - July 2025",
    description: [
      "PowerAlert: Smart electricity usage tracking with alerts, insights, mobile-friendly UI, admin login, and smooth interactions.",
      "CarbonTrack: Dynamic dashboards, charts, API integration, EmailJS, PWA features, gamified learning, and CRUD operations using MockAPI.",
      "Water Quality Analysis: Machine learning model predicting pH, Turbidity, BOD with 90% accuracy using Python, Pandas, Seaborn, and ML algorithms."
    ]
  }
];

const Experience = () => (
  <section id="experience">
    <h2>Work Experience</h2>
    {experienceData.map((exp, index) => (
      <div className="experience" key={index}>
        <h3>{exp.role} - {exp.company}</h3>
        <p><strong>Duration:</strong> {exp.duration}</p>
        <ul>
          {exp.description.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>
    ))}
  </section>
);

export default Experience;