import React, { useState } from "react";
import "./Nav1.css";
import { HashLink as Link } from "react-router-hash-link";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        background: "#333",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        padding: "10px 0",
      }}
    >
      <div className="container d-flex justify-content-between align-items-center">

        {/* Brand */}
        <Link smooth to="/#home-header" className="navbar-brand" style={{ color: "white" }}>
          AG
        </Link>

        {/* Hamburger toggler */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
          style={{ borderColor: "white" }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* FULL Menu on desktop – collapsible on mobile */}
        <div className={`navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav ml-auto">

            <li className="nav-item">
              <Link smooth to="/#section-projects" className="nav-link text-white">
                Projects
              </Link>
            </li>

            <li className="nav-item">
              <Link smooth to="/#section-certifications" className="nav-link text-white">
                Certifications
              </Link>
            </li>

            <li className="nav-item">
              <Link smooth to="/#section-blog" className="nav-link text-white">
                Blog
              </Link>
            </li>

            <li className="nav-item">
              <a href="https://agorbulin.com/download.php" className="nav-link text-white" target="_blank" rel="noreferrer">
                Resume
              </a>
            </li>

            <li className="nav-item">
              <a href="https://linkedin.com/in/aleksandr-gorbulin-b0b37a66"
                 className="nav-link text-white"
                 target="_blank"
                 rel="noreferrer">
                LinkedIn
              </a>
            </li>

            <li className="nav-item">
              <a href="https://codepen.io/AleksGorbulin" className="nav-link text-white" target="_blank" rel="noreferrer">
                Codepen
              </a>
            </li>

            <li className="nav-item">
              <a href="https://github.com/sany777" className="nav-link text-white" target="_blank" rel="noreferrer">
                Git
              </a>
            </li>

            <li className="nav-item">
              <a href="mailto:Aleksgorbulin@gmail.com" className="nav-link text-white">
                Email
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}
