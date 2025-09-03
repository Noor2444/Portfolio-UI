import React from "react";

export default function Navbar(a) {
  return (
    <header>
      <nav className="navbar">
        <div className="logo">
          <img
            src="Logo.png"
            alt="Logo"
          />
        </div>
        <ul>
          {a.hello.map((ele, index) => (
            <li key={index}>
              <a href="#">{ele}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
