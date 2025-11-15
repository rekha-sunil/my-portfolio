import React from "react";

const Header = () => (
  <header className="header" style={{ textAlign: "center", padding: "20px" }}>
    <h1 style={{ fontSize: "32px", marginBottom: "10px" }}>Rekha Sunil</h1>

    <p style={{ fontSize: "18px", marginBottom: "10px" }}>
      Frontend Developer | React.js | Node.js | Machine Learning
    </p>

    <p style={{ fontSize: "16px", marginBottom: "8px" }}>
      Email:{" "}
      <a href="mailto:sunil.rekha258@gmail.com" style={{ color: "blue" }}>
        sunil.rekha258@gmail.com
      </a>{" "}
      | Phone: 9390320267 | Location: Khammam, Telangana
    </p>

    <p style={{ fontSize: "16px" }}>
      GitHub:{" "}
      <a
        href="https://github.com/rekha-sunil"
        target="_blank"
        rel="noreferrer"
        style={{ color: "blue" }}
      >
        github.com/rekha-sunil
      </a>{" "}
      | LinkedIn:{" "}
      <a
        href="http://www.linkedin.com/in/sunil-rekha-a055a7300"
        target="_blank"
        rel="noreferrer"
        style={{ color: "blue" }}
      >
        linkedin.com/in/sunil-rekha
      </a>
    </p>
  </header>
);

export default Header;