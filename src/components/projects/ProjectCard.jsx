import React from "react";

export default function ProjectCard({ p }) {
  return (
    <div className="card" data-aos={p.aos || "fade-up"}>
      <div className="card__side card__side--front">
        <div className={`card__picture ${p.imageClass || ""}`}>&nbsp;</div>
        <h4 className="card__heading">
          <span className="card__heading-span card__heading-span--3">
            {p.title}
          </span>
        </h4>
        <div className="card__details">
          <ul>
            {Array.isArray(p.tech) && p.tech.map(t => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>

      <div className="card__side card__side--back card__side--back-3">
        <div className="card__cta">
          <div className="card__price-box">
            <p className="card__price-only">{p.description}</p>
          </div>
          <div className="btnGroup">
            {p.demoUrl && (
              <a
                href={p.demoUrl}
                className="btn btn--white btn--project"
                target="_blank"
                rel="noopener noreferrer"
              >
                Go to project
              </a>
            )}
            {p.repoUrl && (
              <a
                href={p.repoUrl}
                className="gitButton"
                target="_blank"
                rel="noopener noreferrer"
              >
                git
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
