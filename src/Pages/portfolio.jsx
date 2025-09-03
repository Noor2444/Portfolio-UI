import React from "react";
import "./Portfolio.css";

const Projects = () => {
  return (
    <section className="projects-section">
      <div className="project-card">
        <div className="project-info">
          <h4>Featured Project</h4>
          <h2>Example Project</h2>
          <p>
            A web app for visualizing personalized Spotify data. View your top
            artists, top tracks, recently played tracks, and detailed audio
            information about each track. Create and save new playlists of
            recommended tracks based on your existing playlists and more.
          </p>
        </div>
        <div className="project-image">
          <img src="Project.png" alt="Project 1" />
        </div>
      </div>

      <div className="project-card">
        <div className="project-info">
          <h4>Featured Project</h4>
          <h2>Example Project</h2>
          <p>
            A web app for visualizing personalized Spotify data. View your top
            artists, top tracks, recently played tracks, and detailed audio
            information about each track. Create and save new playlists of
            recommended tracks based on your existing playlists and more.
          </p>
        </div>
        <div className="project-image">
          <img src="Portfolio.png" alt="Project 2" />
        </div>
      </div>
    </section>
  );
};

export default Projects;
