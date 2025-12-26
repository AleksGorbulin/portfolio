// Nav.js
import React, { useEffect, useState } from "react";
import "./Nav.css";
import { HashLink as Link } from "react-router-hash-link";

export default function Nav() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);
  const toggleMenu = () => setOpen((v) => !v);

  // Make navbar more solid after scrolling a bit
  useEffect(() => {
    const onScroll = () => {
      const nav = document.querySelector(".navbar");
      if (!nav) return;

      if (window.scrollY > 20) nav.classList.add("navbar-scrolled");
      else nav.classList.remove("navbar-scrolled");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // run once on mount
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container d-flex justify-content-between align-items-center">
        {/* Brand */}
        <Link smooth to="/#home-header" className="navbar-brand" onClick={closeMenu}>
          AG
        </Link>

        {/* Hamburger toggler */}
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mainNavbar"
          onClick={toggleMenu}
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Collapsible menu */}
        <div id="mainNavbar" className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav ml-auto">
            <li className="nav-item">
              <Link smooth to="/#section-projects" className="nav-link" onClick={closeMenu}>
                Projects
              </Link>
            </li>

            <li className="nav-item">
              <Link smooth to="/#section-certifications" className="nav-link" onClick={closeMenu}>
                Certifications
              </Link>
            </li>

            <li className="nav-item">
              <Link smooth to="/#section-blog" className="nav-link" onClick={closeMenu}>
                Blog
              </Link>
            </li>

            {/* Make Resume a CTA button */}
            <li className="nav-item">
              <a
                href="https://agorbulin.com/download.php"
                className="nav-link nav-cta"
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                Resume
              </a>
            </li>

            <li className="nav-item">
              <a
                href="https://linkedin.com/in/aleksandr-gorbulin-b0b37a66"
                className="nav-link"
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                LinkedIn
              </a>
            </li>

            <li className="nav-item">
              <a
                href="https://codepen.io/AleksGorbulin"
                className="nav-link"
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                Codepen
              </a>
            </li>

            <li className="nav-item">
              <a
                href="https://github.com/sany777"
                className="nav-link"
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                Git
              </a>
            </li>

            <li className="nav-item">
              <a href="mailto:Aleksgorbulin@gmail.com" className="nav-link" onClick={closeMenu}>
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
