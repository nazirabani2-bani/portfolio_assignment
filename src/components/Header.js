 import React from "react";

const Header = () => {
  return (
    <nav style={{
      background: "#4B0082", // purple color
      color: "white",
      padding: "20px",
      textAlign: "center",
      fontSize: "20px",
      fontWeight: "bold"
    }}>
      <h1>Nazira’s Portfolio</h1>
      <div>
        <a href="#home" style={{ margin: "10px", color: "white", textDecoration: "none" }}>Home</a>
        <a href="#about" style={{ margin: "10px", color: "white", textDecoration: "none" }}>About</a>
        <a href="#skills" style={{ margin: "10px", color: "white", textDecoration: "none" }}>Skills</a>
        <a href="#projects" style={{ margin: "10px", color: "white", textDecoration: "none" }}>Projects</a>
        <a href="#contact" style={{ margin: "10px", color: "white", textDecoration: "none" }}>Contact</a>
      </div>
    </nav>
  );
};

export default Header;