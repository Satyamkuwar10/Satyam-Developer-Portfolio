import React, {useContext} from "react";
import {Fade} from "react-reveal";
import "./EducationCard.scss";
import StyleContext from "../../contexts/StyleContext";

export default function EducationCard({school, index = 0}) {
  const {isDark} = useContext(StyleContext);

  if (!school.logo) {
    console.error(
      `Image of ${school.schoolName} is missing in education section`
    );
  }

  const updateSpotlight = (element, clientX, clientY) => {
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--x", `${clientX - rect.left}px`);
    element.style.setProperty("--y", `${clientY - rect.top}px`);
  };

  const cardNumber = String(index + 1).padStart(2, "0");
  const isCompleted =
    school.duration && !school.duration.toLowerCase().includes("present");
  const progressPercent = isCompleted ? "100%" : "65%";
  const statusLabel = isCompleted
    ? `Completed • ${school.duration}`
    : `Pursuing • ${school.duration}`;

  return (
    <Fade bottom duration={1000} distance="20px">
      <div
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
          isDark ? "dark-mode education-glow-card" : "education-glow-card"
        }
      >
        {/* Top Numbered Header Matching Proficiency Containers */}
        <div className="education-card-header">
          <span className="education-card-number">{cardNumber}</span>
          <h2 className="education-degree-title">{school.subHeader}</h2>
        </div>

        {/* Campus Photo Frame */}
        {school.logo && (
          <div className="education-photo-wrapper">
            <img
              className="education-campus-photo"
              src={school.logo}
              alt={school.schoolName}
            />
            <div className="education-photo-overlay"></div>
            {school.location && (
              <span className="education-location-badge">
                <i className="fas fa-map-marker-alt"></i> {school.location}
              </span>
            )}
          </div>
        )}

        {/* College Name & Summary */}
        <div className="education-card-body">
          <h3 className="education-school-name">{school.schoolName}</h3>
          <p className="education-desc">{school.desc}</p>

          {/* Major Focus Inner Pills Matching Proficiency Style */}
          {school.descBullets && school.descBullets.length > 0 && (
            <div className="education-focus-list">
              {school.descBullets.map((item, i) => (
                <div key={i} className="education-focus-pill">
                  <span className="education-focus-dot"></span>
                  <span className="education-focus-text">{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Single-Line Status & Progress Bar */}
        <div className="education-card-footer">
          <span className="education-footer-text">{statusLabel}</span>
          <div className="education-mini-track">
            <div
              className="education-mini-fill"
              style={{width: progressPercent}}
            ></div>
          </div>
        </div>
      </div>
    </Fade>
  );
}