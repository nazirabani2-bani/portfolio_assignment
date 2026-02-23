
import React from "react";

const Skills = () => {
  return (
    <section 
      id="skills" 
      style={{ display: "flex", justifyContent: "center", padding: "50px" }}
    >
      <div 
        style={{
          border: "1px solid #ccc",
          borderRadius: "15px",
          padding: "30px",
          maxWidth: "400px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          backgroundColor: "#f9f9f9",
          transition: "transform 0.3s"
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        <h2>My Skills</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>C</li>
          <li>C++</li>
          <li>JavaScript</li>
          <li>HTML</li>
          <li>Python</li>
        </ul>
      </div>
    </section>
  );
};

export default Skills;