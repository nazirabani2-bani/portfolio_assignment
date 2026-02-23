 import React from "react";

const About = () => {
  return (
    <section 
      id="about" 
      style={{ 
        display: "flex", 
        justifyContent: "center", 
        padding: "50px" 
      }}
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
        <h2>About Me</h2>
        <p>
          I am a Computer Science student passionate about web development and machine learning.
         </p>
        <p>
          In my free time, I love exploring the outdoors, hanging out with friends,  
          and traveling to new places. I enjoy discovering new cultures, trying different foods,  
          and capturing memories through photography. Balancing work and fun keeps me creative and motivated!

        </p>
      </div>
    </section>
  );
};

export default About;