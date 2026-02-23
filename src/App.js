 import React from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div>
      <Header />
      <h1 style={{ textAlign: "center", margin: "40px 0", color: "#4B0082" }}>
        Welcome to My Portfolio
      </h1>
      <Home />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

// ✅ Make sure this line is here:
export default App;