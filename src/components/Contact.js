 import React from "react";

const Contact = () => {
  return (
    <section 
      id="contact" 
      style={{ display: "flex", justifyContent: "center", padding: "50px" }}
    >
      <div 
        style={{
          border: "1px solid #ccc",
          borderRadius: "15px",
          padding: "30px",
          maxWidth: "400px",
          width: "100%",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          backgroundColor: "#f9f9f9",
          transition: "transform 0.3s"
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        <h2>Contact Me</h2>
        <p>Email: <a href="mailto:nazirabani2@gmail.com" style={{ color: "#4B0082", textDecoration: "none" }} target="_blank">nazirabani2@gmail.com</a></p>
        <p>Github: <a href="https://github.com/nazirabani2-bani" style={{ color: "#4B0082", textDecoration: "none" }} target="_blank">nazirabani2-bani</a></p>
      </div>
    </section>
  );
};

export default Contact;