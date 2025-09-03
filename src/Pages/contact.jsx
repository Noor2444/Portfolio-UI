import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-section">
      <h2>Contact</h2>
      <p>
        I'm currently looking to join a cross-functional team that values improving people's lives
        through accessible design, or have a project in mind? Let's connect.
      </p>
      <a href="chnoor4040@gmail.com" className="email">
        chnoor4040@gmail.com
      </a>
      <div className="icons">
        <a href="https://instagram.com"  rel="noopener noreferrer">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="https://chrome.com"  rel="noopener noreferrer">
          <i className="fab fa-chrome"></i>
        </a>
        <a href="https://google.com" rel="noopener noreferrer">
          <i className="fab fa-google"></i>
        </a>
      </div>
    </div>
  );
};

export default Contact;
