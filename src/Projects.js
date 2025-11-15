import React from "react";

const projectData = [
  {
    name: "PowerAlert",
    link: "https://power-alert-project.vercel.app/",
    description: "Smart electricity usage tracking and optimization platform to monitor and manage energy efficiently.",
    tech: "React.js, Bootstrap, Chart.js",
  },
  {
    name: "CarbonTrack",
    link: "https://carbon-track-ruddy.vercel.app/",
    description: "Web app to track daily carbon footprint with interactive dashboard and gamified insights.",
    tech: "React.js, TailwindCSS, MockAPI, EmailJS, Chart.js"
  },
  {
    name: "Water Quality Analysis",
    link: "#",
    description: "Machine Learning project to predict water quality parameters with 90% accuracy.",
    tech: "Python, Scikit-learn, Matplotlib, Seaborn, Pandas"
  }
];

const Projects = () => (
  <section id="projects">
    <h2>Projects</h2>
    {projectData.map((project, index) => (
      <div className="project" key={index}>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <p><strong>Tech Stack:</strong> {project.tech}</p>
        <a href={project.link} target="_blank" rel="noreferrer">View Project</a>
      </div>
    ))}
  </section>
);

export default Projects;