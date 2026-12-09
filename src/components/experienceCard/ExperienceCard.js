import React from "react";
import "./ExperienceCard.scss";

export default function ExperienceCard({cardInfo, isDark, index = 0}) {
  const updateSpotlight = (element, clientX, clientY) => {
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--x", `${clientX - rect.left}px`);
    element.style.setProperty("--y", `${clientY - rect.top}px`);
  };

  const cardNumber = String(index + 1).padStart(2, "0");

  return (
    <div
      style={{animationDelay: `${0.12 + index * 0.16}s`}}
      onMouseMove={e => updateSpotlight(e.currentTarget, e.clientX, e.clientY)}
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
        isDark ? "dark-mode exp-glow-card" : "exp-glow-card"
      }
    >
      {/* Top Row: Company Emblem, Name & Duration Badge */}
      <div className="exp-card-top">
        <div className="exp-company-group">
          {cardInfo.companylogo ? (
            <img
              className="exp-company-logo"
              src={cardInfo.companylogo}
              alt={cardInfo.company}
            />
          ) : (
            <div className="exp-monogram-badge">
              <span>{cardInfo.monogram || cardNumber}</span>
            </div>
          )}
          <div className="exp-company-meta">
            <h2 className="exp-company-name">{cardInfo.company}</h2>
            {cardInfo.tagline && (
              <span className="exp-tagline">{cardInfo.tagline}</span>
            )}
          </div>
        </div>

        <span className="exp-date-pill">{cardInfo.date}</span>
      </div>

      {/* Role Title Badge */}
      <div className="exp-role-row">
        <span className="exp-role-badge">
          <i className="fas fa-laptop-code"></i> {cardInfo.role}
        </span>
      </div>

      {/* Overview Summary */}
      <p className="exp-summary-text">{cardInfo.desc}</p>

      {/* Key Responsibilities List */}
      {cardInfo.descBullets && cardInfo.descBullets.length > 0 && (
        <div className="exp-bullets-container">
          {cardInfo.descBullets.map((item, i) => (
            <div key={i} className="exp-bullet-pill">
              <span className="exp-bullet-dot"></span>
              <span className="exp-bullet-text">{item}</span>
            </div>
          ))}
        </div>
      )}

      {/* Bottom Tech Stack Footer */}
      {cardInfo.techHighlights && cardInfo.techHighlights.length > 0 && (
        <div className="exp-card-footer">
          <div className="exp-tech-tags">
            {cardInfo.techHighlights.map((tech, idx) => (
              <span key={idx} className="exp-tech-chip">
                {tech}
              </span>
            ))}
          </div>
          <div className="exp-glow-line"></div>
        </div>
      )}
    </div>
  );
}