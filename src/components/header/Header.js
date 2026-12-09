import React, {useContext, useState} from "react";
import Headroom from "react-headroom";
import "./Header.scss";
import StyleContext from "../../contexts/StyleContext";
import {
  greeting,
  workExperiences,
  skillsSection,
  educationInfo,
  bigProjects,
  achievementSection,
  blogSection
} from "../../portfolio";

function Header() {
  const {isDark} = useContext(StyleContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const viewExperience = workExperiences && workExperiences.display;
  const viewEducation = educationInfo && educationInfo.display;
  const viewProjects = bigProjects && bigProjects.display;
  const viewSkills = skillsSection && skillsSection.display;
  const viewAchievement = achievementSection && achievementSection.display;
  const viewReviews = blogSection && blogSection.display;

  const closeMenu = () => setMenuOpen(false);

  return (
    <Headroom>
      <header className={isDark ? "dark-menu header" : "header"}>
        <div className="header-inner">
          {/* Brand Logo */}
          <a href="#greeting" className="logo" onClick={closeMenu}>
            <span className="grey-color">&lt;</span>
            <span className="logo-name">{greeting.username}</span>
            <span className="grey-color">/&gt;</span>
          </a>

          {/* Navigation Links + Mobile Trigger */}
          <div className="header-right">
            <nav className={menuOpen ? "nav-menu open" : "nav-menu"}>
              <ul className={isDark ? "dark-menu menu" : "menu"}>
                {viewSkills && (
                  <li>
                    <a href="#skills" onClick={closeMenu}>
                      Skills
                    </a>
                  </li>
                )}
                {viewEducation && (
                  <li>
                    <a href="#education" onClick={closeMenu}>
                      Education
                    </a>
                  </li>
                )}
                {viewExperience && (
                  <li>
                    <a href="#experience" onClick={closeMenu}>
                      Experience
                    </a>
                  </li>
                )}
                {viewProjects && (
                  <li>
                    <a href="#projects" onClick={closeMenu}>
                      Projects
                    </a>
                  </li>
                )}
                {viewAchievement && (
                  <li>
                    <a href="#achievements" onClick={closeMenu}>
                      Achievements
                    </a>
                  </li>
                )}
                {viewReviews && (
                  <li>
                    <a href="#reviews" onClick={closeMenu}>
                      Reviews
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href="#contact"
                    className="nav-cta-btn"
                    onClick={closeMenu}
                  >
                    Contact Me
                  </a>
                </li>
              </ul>
            </nav>

            {/* Mobile Hamburger Button */}
            <div className="header-actions">
              <button
                type="button"
                className={menuOpen ? "menu-icon open" : "menu-icon"}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <span className="navicon"></span>
              </button>
            </div>
          </div>
        </div>
      </header>
    </Headroom>
  );
}

export default Header;