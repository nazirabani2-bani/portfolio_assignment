 import React from "react";

const Projects = () => {
  return (
    <section 
      id="projects" 
      style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", padding: "50px" }}
    >
      {/* Card 1 */}
      <div 
        style={{
          border: "1px solid #ccc",
          borderRadius: "15px",
          padding: "30px",
          margin: "10px",
          width: "300px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          backgroundColor: "#f9f9f9",
          transition: "transform 0.3s"
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        <h3>Student Dropout Prediction System</h3>
        <p>A project predicting student dropout using machine learning.</p>
      </div>

      {/* Card 2 */}
      <div 
        style={{
          border: "1px solid #ccc",
          borderRadius: "15px",
          padding: "30px",
          margin: "10px",
          width: "300px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          backgroundColor: "#f9f9f9",
          transition: "transform 0.3s"
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        <h3>Heart Disease Prediction using ML</h3>
        <p>A project predicting heart disease using machine learning techniques.</p>
      </div>
    </section>
  );
};

export default Projects;