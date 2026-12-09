import React, {useContext, useState} from "react";
import "./StartupProjects.scss";
import {bigProjects} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function StartupProject() {
  const {isDark} = useContext(StyleContext);
  const [selectedProject, setSelectedProject] = useState(null);

  if (!bigProjects.display) {
    return null;
  }

  const updateSpotlight = (element, clientX, clientY) => {
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--x", `${clientX - rect.left}px`);
    element.style.setProperty("--y", `${clientY - rect.top}px`);
  };

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="projects">
        <div className="projects-section-wrapper">
          <h1 className={isDark ? "dark-mode skills-heading" : "skills-heading"}>
            {bigProjects.title}
          </h1>
          <p
            className={
              isDark
                ? "dark-mode project-subtitle"
                : "subTitle project-subtitle"
            }
          >
            {bigProjects.subtitle}
          </p>

          <div className="projects-container">
            {bigProjects.projects.map((project, i) => {
              return (
                <div
                  key={i}
                  style={{animationDelay: `${0.1 + i * 0.12}s`}}
                  onMouseMove={e =>
                    updateSpotlight(e.currentTarget, e.clientX, e.clientY)
                  }
                  onTouchMove={e => {
                    if (e.touches && e.touches[0]) {
                      updateSpotlight(
                        e.currentTarget,
                        e.touches[0].clientX,
                        e.touches[0].clientY
                      );
                    }
                  }}
                  className={
                    isDark
                      ? "dark-mode project-glow-card"
                      : "project-glow-card"
                  }
                >
                  {/* Top Real Screenshot Container + Hover "View Details" Pill */}
                  <div
                    className="project-image-frame"
                    onClick={() => setSelectedProject(project)}
                  >
                    <img
                      src={project.image}
                      alt={project.projectName}
                      className="project-preview-img"
                    />

                    <div className="project-hover-overlay">
                      <button
                        type="button"
                        className="project-view-details-btn"
                        onClick={e => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                      >
                        View Details
                      </button>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="project-card-content">
                    <div className="project-title-row">
                      <h2 className="project-card-title">
                        {project.projectName}
                      </h2>

                      <div className="project-action-icons">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-icon-link"
                            aria-label={`${project.projectName} GitHub Repository`}
                            title="View Source Code"
                          >
                            <i className="fab fa-github"></i>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target={
                              project.liveUrl.startsWith("#")
                                ? "_self"
                                : "_blank"
                            }
                            rel="noopener noreferrer"
                            className="project-icon-link"
                            aria-label={`${project.projectName} Live Demo`}
                            title="Visit Live Project"
                          >
                            <i className="fas fa-external-link-alt"></i>
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="project-card-desc">{project.projectDesc}</p>

                    {/* Tech Stack Pills */}
                    {project.techStack && project.techStack.length > 0 && (
                      <div className="project-tech-pills">
                        {project.techStack.map((tech, idx) => (
                          <span key={idx} className="project-tech-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Bottom Glowing Accent Line */}
                  <div className="project-bottom-glow-line"></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Details Modal */}
        {selectedProject && (
          <div
            className="project-modal-backdrop"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className={
                isDark ? "dark-mode project-modal-box" : "project-modal-box"
              }
              onClick={e => e.stopPropagation()}
            >
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                &times;
              </button>

              <div className="project-modal-banner">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.projectName}
                  className="project-preview-img"
                />
              </div>

              <h2 className="project-modal-title">
                {selectedProject.projectName}
              </h2>
              <p className="project-modal-desc">
                {selectedProject.projectDesc}
              </p>

              <div className="project-tech-pills modal-pills">
                {selectedProject.techStack.map((tech, idx) => (
                  <span key={idx} className="project-tech-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-modal-actions">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-action-btn primary"
                  >
                    <i className="fab fa-github"></i> View on GitHub
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target={
                      selectedProject.liveUrl.startsWith("#")
                        ? "_self"
                        : "_blank"
                    }
                    rel="noopener noreferrer"
                    className="modal-action-btn secondary"
                    onClick={() => setSelectedProject(null)}
                  >
                    <i className="fas fa-external-link-alt"></i> Live Preview
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </Fade>
  );
}