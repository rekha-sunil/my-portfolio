import React from "react";

const educationData = [
  { degree: "MCA", cgpa: "8.5", institution: "University P.G College, Secunderabad", year: "2022 - 2024" },
  { degree: "B.Sc Computer Science", cgpa: "7.6", institution: "Kavitha Memorial Degree & PG College", year: "2019 - 2022" },
  { degree: "Intermediate", institution: "Resonance Junior College", year: "2017 - 2019" },
  { degree: "SSC", cgpa: "7.8", institution: "Sri Bhashyam High School", year: "2016 - 2017" }
];

const Education = () => (
  <section id="education">
    <h2>Education</h2>
    {educationData.map((edu, index) => (
      <div className="education" key={index}>
        <h3>{edu.degree}</h3>
        <p>{edu.institution} | {edu.year} {edu.cgpa ? `| CGPA: ${edu.cgpa}` : ""}</p>
      </div>
    ))}
  </section>
);

export default Education;