import React from "react";

const skills = {
  Frontend: ["HTML", "CSS (Bootstrap, Ant Design, TailwindCSS)", "JavaScript", "React.js"],
  Backend: ["Node.js", "Python", "Machine Learning"],
  Databases: ["Postgres", "SQL", "MongoDB"],
  IDEs: ["VS Code", "PyCharm", "Jupyter Notebook","Git","Github"],
  SoftSkills: ["Problem-solving", "Teamwork", "Communication", "Adaptability"]
};

const Skills = () => (
  <section id="skills">
    <h2>Skills</h2>
    {Object.entries(skills).map(([category, skillList], index) => (
      <div key={index}>
        <h3>{category}</h3>
        <ul className="skills-list">
          {skillList.map((skill, i) => <li key={i}>{skill}</li>)}
        </ul>
      </div>
    ))}
  </section>
);

export default Skills;