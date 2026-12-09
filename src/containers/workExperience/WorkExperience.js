import React, {useContext} from "react";
import "./WorkExperience.scss";
import ExperienceCard from "../../components/experienceCard/ExperienceCard";
import {workExperiences} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function WorkExperience() {
  const {isDark} = useContext(StyleContext);

  if (!workExperiences.display) {
    return null;
  }

  return (
    <div id="experience">
      <Fade bottom duration={1000} distance="20px">
        <div className="experience-container" id="workExperience">
          <h1
            className={
              isDark
                ? "dark-mode experience-heading"
                : "experience-heading"
            }
          >
            Experiences
          </h1>
          <div className="experience-cards-div">
            {workExperiences.experience.map((card, i) => {
              return (
                <ExperienceCard
                  key={i}
                  index={i}
                  isDark={isDark}
                  cardInfo={{
                    company: card.company,
                    monogram: card.monogram,
                    tagline: card.tagline,
                    desc: card.desc,
                    date: card.date,
                    companylogo: card.companylogo,
                    role: card.role,
                    descBullets: card.descBullets,
                    techHighlights: card.techHighlights
                  }}
                />
              );
            })}
          </div>
        </div>
      </Fade>
    </div>
  );
}