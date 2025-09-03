import React from "react";
import "./Section2.css";

const section2 = () => {
  return (
    <section className="work-section">
      <h2>Work Experience</h2>
      <div className="cards">
        <div className="custom-card">
          <div className="card-icon">&#x2B50;</div>
          <div className="card-text">
            <h5>CIB on the Mobile</h5>
            <p>
              Take your client onboard seamlessly by our amazing tool of digital
              onboard process.
            </p>
            <button>Learn More</button>
          </div>
        </div>

        <div className="custom-card">
         <div className="card-icon">&#x1F388;</div>
          <div className="card-text">
            <h5>CIB on the Mobile</h5>
            <p>
              Take your client onboard seamlessly by our amazing tool of digital
              onboard process.
            </p>
            <button>Learn More</button>
          </div>
        </div>

        <div className="custom-card">
          <div className="card-icon">&#x1FA90;</div>
          <div className="card-text">
            <h5>CIB on the Mobile</h5>
            <p>
              Take your client onboard seamlessly by our amazing tool of digital
              onboard process.
            </p>
            <>Learn More</>
          </div>
        </div>

        <div className="custom-card">
          <div className="card-icon">&#x1F48E;</div>
          <div className="card-text">
            <h5>CIB on the Mobile</h5>
            <p>
              Take your client onboard seamlessly by our amazing tool of digital
              onboard process.
            </p>
            <button>Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default section2;
