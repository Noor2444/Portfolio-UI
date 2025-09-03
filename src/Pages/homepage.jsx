import React from "react";
import "./Homepage.css";

const Homepage = () => {
  return (
    <div className="container">
      <div className="avatar">
        <img src="/Me.png"alt="Avatar with Laptop"/>
      </div>
      <div className="text-content">
        <p className="intro">
          Hello! I am <span>Ibrahim Memon</span>
        </p>
        <p className="Title">A Designer who</p>
        <h1 className="main-text">
          Judges a book <br /> by its <span>cover</span>..
        </h1>
        <p className="paragraph">
          Because if the cover does not impress you what else can?
        </p>
      </div>
    </div>
  );
}

export default Homepage;
