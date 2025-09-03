import React from "react";
import "./Section1.css"; 

const section1= () => {
  return (
    <section className="sec1">
      <div className="hero-content">
        <h1> I'm a Software Engineer </h1>
        <p className="Paragraph">
          Currently, I'm a Software Engineer at {" "}
          <a href="https://facebook.com" rel="noreferrer">
          <img src="https://upload.wikimedia.org/wikipedia/commons/1/1b/Facebook_icon.svg" alt="Facebook"className="icon"/> {" "} Facebook </a>
        </p>
        <p className="description">
          A self-taught UI/UX designer, functioning in the industry for 3+ years now. <br />
          I make meaningful and delightful digital products that create an equilibrium <br />
          between user needs and business goals.
        </p>
      </div>
    </section>
  );
};

export default section1;
