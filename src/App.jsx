import React from "react";
import "./Navbar.css";
import "./App.css";
import Navbar from "./Pages/Navbar";
import Homepage from "./Pages/homepage";
import Section1 from "./Pages/section1";
import Section2 from "./Pages/section2";
import Skills from "./Pages/skills";
import Portfolio from "./Pages/portfolio";
import Contact from "./Pages/contact";
import '@fortawesome/fontawesome-free/css/all.min.css';



function App() {
  const namecode = ["Home", "About", "Lab"];

  return (
    <>
      <Navbar hello={namecode} />
      <Homepage />
      <Section1 />
      <Section2 />
      <Skills />
      <Portfolio/>
      <Contact />
    </>
  );
}

export default App;
