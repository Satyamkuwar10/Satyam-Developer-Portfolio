import React, {useContext} from "react";
import "./Footer.scss";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import {greeting, socialMediaLinks} from "../../portfolio";

export default function Footer() {
  const {isDark} = useContext(StyleContext);

  const gmailComposeUrl = socialMediaLinks.gmail
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        socialMediaLinks.gmail
      )}`
    : "";

  const socialLinks = [
    {
      name: "GitHub",
      url: socialMediaLinks.github,
      icon: "fab fa-github"
    },
    {
      name: "LinkedIn",
      url: socialMediaLinks.linkedin,
      icon: "fab fa-linkedin-in"
    },
    {
      name: "Email",
      url: gmailComposeUrl,
      icon: "fas fa-envelope"
    },
    {
      name: "X (Twitter)",
      url: socialMediaLinks.twitter,
      icon: "fab fa-twitter"
    },
    {
      name: "Instagram",
      url: socialMediaLinks.instagram,
      icon: "fab fa-instagram"
    }
  ].filter(item => Boolean(item.url));

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: "smooth"});
  };

  return (
    <Fade bottom duration={1000} distance="10px">
      <footer
        className={isDark ? "dark-mode portfolio-footer" : "portfolio-footer"}
      >
        <div className="footer-glow-container">
          <div className="footer-top-row">
            {/* Brand & Tagline */}
            <div className="footer-brand-col">
              <a href="#greeting" className="footer-logo">
                <span className="footer-bracket">&lt;</span>
                <span className="footer-brand-name">
                  {greeting.username || "Satyam Kuwar"}
                </span>
                <span className="footer-bracket">/&gt;</span>
              </a>
           
<p className="footer-tagline">
  Full-Stack Developer &amp; Cloud Engineer at{" "}
  <span>Nineup Solutions</span> • Specializing in React.js,
  Next.js, TypeScript, Node.js, cloud-based backends,
  API development, and AI-assisted automation.
</p>

            </div>

            {/* Quick Section Links */}
            <div className="footer-nav-col">
              <span className="footer-col-title">Quick Navigation</span>
              <div className="footer-nav-links">
                <a href="#skills">Skills</a>
                <a href="#education">Education</a>
                <a href="#experience">Experience</a>
                <a href="#projects">Projects</a>
                <a href="#achievements">Achievements</a>
                <a href="#reviews">Reviews</a>
                <a href="#contact">Contact</a>
              </div>
            </div>

            {/* Social Icons & Back to Top */}
            <div className="footer-actions-col">
              <div className="footer-social-icons">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label={social.name}
                    title={social.name}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>

              <button
                type="button"
                className="footer-top-btn"
                onClick={scrollToTop}
                aria-label="Scroll back to top"
              >
                <i className="fas fa-arrow-up"></i>
                <span>Back to Top</span>
              </button>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="footer-bottom-bar">
            <p className="footer-copyright">
              © {new Date().getFullYear()} <strong>Satyam Kuwar</strong>. All
              rights reserved.
            </p>
            <p className="footer-location-note">
              Shirpur, Maharashtra, India 
            </p>
          </div>

          <div className="footer-bottom-glow-line"></div>
        </div>
      </footer>
    </Fade>
  );
}