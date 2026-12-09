import React, {useContext} from "react";
import "./Progress.scss";
import {techStack} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

const TechSymbol = ({name}) => {
  switch (name) {
    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#EF652A" d="M12 3.6v16.8l5.9-1.4L19.3 3.6H12z" />
          <path
            fill="#FFF"
            d="M12 9.4H8.6l-.2-2.3H12V4.9H6l.6 6.7H12V9.4zm0 5.8l-2.6-.7-.2-1.9H7l.3 3.6 4.7 1.3v-2.3z"
          />
          <path
            fill="#EBEBEB"
            d="M12 9.4v2.2h3.1l-.3 3.2-2.8.8v2.3l4.7-1.3.6-7.2H12zm0-4.5v2.2h5.7l.2-2.2H12z"
          />
        </svg>
      );
    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <path fill="#1572B6" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.6v16.8l5.9-1.4L19.3 3.6H12z" />
          <path
            fill="#FFF"
            d="M12 9.4H8.8l.2 2.2H12v2.2H7.2l-.6-6.6H12v2.2zm0 5.8l-2.6-.7-.2-1.9H7l.3 3.6 4.7 1.3v-2.3z"
          />
          <path
            fill="#EBEBEB"
            d="M12 9.4v2.2h3.1l-.3 3.2-2.8.8v2.3l4.7-1.3.6-7.2H12zm0-4.5v2.2h5.7l.2-2.2H12z"
          />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            fill="#1F2328"
            d="M10.8 16.6c0 1.6-.9 2.5-2.4 2.5-1.1 0-1.9-.6-2.3-1.4l1.3-.8c.2.4.5.7 1 .7.5 0 .8-.2.8-1v-5.3h1.6v5.3zm3.8 2.5c-1.4 0-2.4-.7-2.8-1.6l1.3-.8c.3.6.8 1 1.6 1 .7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.2-1.1l-.4-.2c-1.2-.5-2-1.2-2-2.5 0-1.3 1-2.2 2.5-2.2 1.1 0 1.9.4 2.4 1.4l-1.3.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.4.6 2.2 1.2 2.2 2.6 0 1.5-1.2 2.4-2.6 2.4z"
          />
        </svg>
      );
    case "React.js":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1.4" fill="none">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse
              cx="12"
              cy="12"
              rx="9.5"
              ry="3.8"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9.5"
              ry="3.8"
              transform="rotate(120 12 12)"
            />
          </g>
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg nextjs-icon">
          <circle cx="12" cy="12" r="10" className="next-bg" />
          <path
            className="next-fg"
            d="M8.5 16V8h1.4l5.8 7.5V8H17v8h-1.3L9.9 8.5V16H8.5z"
          />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <path
            fill="#38BDF8"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"
          />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <path
            fill="#339933"
            d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm3.4 13.3c0 1.4-1 2.2-2.6 2.2-1.3 0-2.2-.6-2.6-1.5l1.3-.8c.2.5.6.8 1.2.8.6 0 1-.3 1-.9V9.5h1.7v5.8z"
          />
        </svg>
      );
    case "Express.js":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg express-icon">
          <rect
            x="2"
            y="4"
            width="20"
            height="16"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill="currentColor"
            fontFamily="monospace"
          >
            ex
          </text>
        </svg>
      );
    case "REST API":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <path
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"
          />
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#00758F" />
          <path
            fill="#00758F"
            d="M4.5 6v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6c0 1.66-3.36 3-7.5 3S4.5 7.66 4.5 6z"
          />
          <path
            fill="#F29111"
            d="M4.5 12.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5c0 1.66-3.36 3-7.5 3s-7.5-1.34-7.5-3z"
          />
        </svg>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <path
            fill="#47A248"
            d="M12 2.2c-2.6 3.2-5 6.4-5 10.2 0 3.5 2.2 6.2 4.5 7.2V22h1v-2.4c2.3-1 4.5-3.7 4.5-7.2 0-3.8-2.4-7-5-10.2z"
          />
          <path fill="#81C784" d="M12 2.2v17.4c2.3-1 4.5-3.7 4.5-7.2 0-3.8-2.4-7-4.5-10.2z" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <circle cx="12" cy="11" r="7.5" fill="#336791" />
          <path
            fill="#FFF"
            d="M9.5 9.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zm5 0a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 13.5c-1.2 0-2 .8-2 2v4.5h2v-4c0-.4.3-.7.7-.7s.7.3.7.7v2.5h1.8V16c0-1.5-1.3-2.5-3.2-2.5z"
          />
        </svg>
      );
    case "Java":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <path
            fill="none"
            stroke="#EA2D2E"
            strokeWidth="1.8"
            strokeLinecap="round"
            d="M10 3c1.5 1.5-1.5 2.5 0 4M14 2.5c1.5 1.5-1.5 2.5 0 4"
          />
          <path
            fill="#5382A1"
            d="M6 10h10v4a5 5 0 0 1-10 0v-4zm10 1h1.5a2 2 0 0 1 0 4H16v-4z"
          />
          <path
            stroke="#EA2D2E"
            strokeWidth="2"
            strokeLinecap="round"
            d="M5 20.5h12"
          />
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <path
            fill="#3776AB"
            d="M11.9 2C8.7 2 9 3.4 9 3.4V5h3v.6H7.2S5 5.3 5 8.5s1.9 3.1 1.9 3.1h1.1v-1.6s-.1-1.9 1.9-1.9h3.2s1.8 0 1.8-1.8V3.8S15.2 2 11.9 2zm-1.6 1.1a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c3.2 0 2.9-1.4 2.9-1.4V19h-3v-.6h4.8s2.2.3 2.2-2.9-1.9-3.1-1.9-3.1H16v1.6s.1 1.9-1.9 1.9h-3.2s-1.8 0-1.8 1.8v2.5S8.8 22 12.1 22zm1.6-1.1a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2z"
          />
        </svg>
      );
    case "C":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#283593" />
          <path
            fill="#FFF"
            d="M14.8 14.2a3.5 3.5 0 1 1 0-4.4l1.8-1.2a5.6 5.6 0 1 0 0 6.8l-1.8-1.2z"
          />
        </svg>
      );
    case "C++":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
          <path
            fill="#FFF"
            d="M11.6 14.1a3.2 3.2 0 1 1 0-4.2l1.6-1.1a5.1 5.1 0 1 0 0 6.4l-1.6-1.1zM15.2 11.3h1v-1h1.1v1h1v1.1h-1v1h-1.1v-1h-1v-1.1zm3.6 0h.9v-1h1v1h.9v1.1h-.9v1h-1v-1h-.9v-1.1z"
          />
        </svg>
      );
    case "SQL":
      return (
        <svg viewBox="0 0 24 24" className="tech-svg">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" fill="#6366F1" />
          <path
            fill="#4F46E5"
            d="M4.5 5.5v4.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5c0 1.55-3.36 2.8-7.5 2.8S4.5 7.05 4.5 5.5z"
          />
          <path
            fill="#4338CA"
            d="M4.5 11.5V16c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-4.5c0 1.55-3.36 2.8-7.5 2.8s-7.5-1.25-7.5-2.8z"
          />
        </svg>
      );
    default:
      return null;
  }
};

const skillCategories = [
  {
    number: "01",
    title: "Frontend Technologies",
    proficiencyLabel: "Proficiency: 92% • Production UI & Responsive Design",
    proficiencyPercent: "92%",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS"
    ]
  },
  {
    number: "02",
    title: "Backend Technologies",
    proficiencyLabel: "Proficiency: 88% • Scalable APIs & Databases",
    proficiencyPercent: "88%",
    items: [
      "Node.js",
      "Express.js",
      "REST API",
      "MySQL",
      "MongoDB",
      "PostgreSQL"
    ]
  },
  {
    number: "03",
    title: "Programming Languages",
    proficiencyLabel: "Proficiency: 90% • Core Logic, OOP & Data Queries",
    proficiencyPercent: "90%",
    items: ["Java", "Python", "C", "C++", "JavaScript", "SQL"]
  }
];

export default function StackProgress() {
  const {isDark} = useContext(StyleContext);

  if (!techStack.viewSkillBars) {
    return null;
  }

  const updateSpotlight = (element, clientX, clientY) => {
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--x", `${clientX - rect.left}px`);
    element.style.setProperty("--y", `${clientY - rect.top}px`);
  };

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="skills-container" id="proficiency">
        <h1 className={isDark ? "dark-mode skills-heading" : "skills-heading"}>
          Proficiency
        </h1>

        <div className="proficiency-cards-grid">
          {skillCategories.map((category, index) => (
            <div
              key={category.number}
              style={{animationDelay: `${0.12 + index * 0.16}s`}}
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
                  ? "dark-mode proficiency-glow-card"
                  : "proficiency-glow-card"
              }
            >
              {/* Card Header */}
              <div className="proficiency-card-header">
                <span className="proficiency-card-number">
                  {category.number}
                </span>
                <h2 className="proficiency-card-title">{category.title}</h2>
              </div>

              {/* 2-Column Tech Items Grid with Symbols */}
              <div className="proficiency-tech-grid">
                {category.items.map(tech => (
                  <div key={tech} className="proficiency-tech-pill">
                    <TechSymbol name={tech} />
                    <span className="proficiency-tech-name">{tech}</span>
                  </div>
                ))}
              </div>

              {/* Single-Line Proficiency Indicator at Bottom */}
              <div className="proficiency-card-footer">
                <span className="proficiency-footer-text">
                  {category.proficiencyLabel}
                </span>
                <div className="proficiency-mini-track">
                  <div
                    className="proficiency-mini-fill"
                    style={{width: category.proficiencyPercent}}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Fade>
  );
}