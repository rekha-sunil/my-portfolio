import React from "react";

const certifications = [
  "Codesoft Virtual Internship in Python Programming",
  "TCS ION certification course",
  "Data Science Internship at Arjun Analytics (6 months)"
];

const Certifications = () => (
  <section id="certifications">
    <h2>Certifications & Achievements</h2>
    <ul>
      {certifications.map((cert, index) => <li key={index}>{cert}</li>)}
    </ul>
  </section>
);

export default Certifications;