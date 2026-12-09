import React, {useContext} from "react";
import {Fade} from "react-reveal";
import emoji from "react-easy-emoji";
import "./Greeting.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {greeting} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  const {isDark} = useContext(StyleContext);

  if (!greeting.displayGreeting) {
    return null;
  }

  const updateSpotlight = (element, clientX, clientY) => {
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--x", `${clientX - rect.left}px`);
    element.style.setProperty("--y", `${clientY - rect.top}px`);
  };

  return (
    <Fade bottom duration={1000} distance="24px">
      <section className="hero-greet-section" id="greeting">
        <div className="hero-greet-wrapper">
          {/* Left Column: Intro, Role Pills, Summary, CTAs & Socials */}
          <div className="hero-greet-left">
            <div
              className={
                isDark
                  ? "dark-mode hero-status-pill"
                  : "hero-status-pill"
              }
            >
              <span className="hero-pulse-dot"></span>
              <span>Available for Full-Stack, QA &amp; AI Projects</span>
            </div>

            <h1
              className={
                isDark ? "dark-mode hero-main-title" : "hero-main-title"
              }
            >
              Hi, I&apos;m{" "}
              <span className="hero-gradient-name">Satyam Kuwar</span>{" "}
              <span className="wave-emoji">{emoji("👋")}</span>
            </h1>

            <div className="hero-role-badges">
              <span
                className={
                  isDark ? "dark-mode hero-role-chip" : "hero-role-chip"
                }
              >
                Full-Stack Engineer
              </span>
              <span
                className={
                  isDark ? "dark-mode hero-role-chip" : "hero-role-chip"
                }
              >
                QA &amp; Automation Specialist
              </span>
              <span
                className={
                  isDark ? "dark-mode hero-role-chip" : "hero-role-chip"
                }
              >
                Cloud &amp; AI Engineer
              </span>
            </div>

            <p
              className={
                isDark
                  ? "dark-mode hero-description-text"
                  : "hero-description-text"
              }
            >
              {greeting.subTitle}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="hero-cta-row">
              <a href="#projects" className="hero-btn-primary">
                <i className="fas fa-rocket"></i>
                <span>Explore Projects</span>
              </a>

              <a
                href="#contact"
                className={
                  isDark
                    ? "dark-mode hero-btn-secondary"
                    : "hero-btn-secondary"
                }
              >
                <i className="fas fa-paper-plane"></i>
                <span>Contact Me</span>
              </a>

              {greeting.resumeLink && (
                <a
                  href={greeting.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    isDark
                      ? "dark-mode hero-btn-secondary"
                      : "hero-btn-secondary"
                  }
                >
                  <i className="fas fa-file-alt"></i>
                  <span>Resume</span>
                </a>
              )}
            </div>

            {/* Social Icons */}
            <div className="hero-socials-row">
              <SocialMedia />
            </div>
          </div>

          {/* Right Column: Modern Glowing Code Terminal & Quick Metrics Card */}
          <div className="hero-greet-right">
            <div
              onMouseMove={e =>
                updateSpotlight(e.currentTarget, e.clientX, e.clientY)
              }
              className={
                isDark
                  ? "dark-mode hero-terminal-card"
                  : "hero-terminal-card"
              }
            >
              {/* Window Top Bar */}
              <div className="terminal-top-bar">
                <div className="terminal-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="terminal-filename">
                  satyam.engineer.ts
                </span>
                <span className="terminal-live-tag">ONLINE</span>
              </div>

              {/* Code Content */}
              <div className="terminal-code-body">
                <div className="code-line">
                  <span className="line-num">01</span>
                  <span className="code-keyword">const</span>{" "}
                  <span className="code-var">developer</span>{" "}
                  <span className="code-op">=</span> {"{"}
                </div>
                <div className="code-line">
                  <span className="line-num">02</span>
                  <span className="code-indent">
                    <span className="code-prop">name</span>:{" "}
                    <span className="code-str">&quot;Satyam Kuwar&quot;</span>,
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">03</span>
                  <span className="code-indent">
                    <span className="code-prop">agency</span>:{" "}
                    <span className="code-str">
                      &quot;Nineup Solutions&quot;
                    </span>
                    ,
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">04</span>
                  <span className="code-indent">
                    <span className="code-prop">stack</span>: [
                    <span className="code-str">&quot;Next.js&quot;</span>,{" "}
                    <span className="code-str">&quot;MERN&quot;</span>,{" "}
                    <span className="code-str">&quot;Java&quot;</span>,{" "}
                    <span className="code-str">&quot;Python&quot;</span>],
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">05</span>
                  <span className="code-indent">
                    <span className="code-prop">aiAndCloud</span>: [
                    <span className="code-str">&quot;LLMs&quot;</span>,{" "}
                    <span className="code-str">&quot;n8n&quot;</span>,{" "}
                    <span className="code-str">&quot;AWS&quot;</span>,{" "}
                    <span className="code-str">&quot;Docker&quot;</span>],
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">06</span>
                  <span className="code-indent">
                    <span className="code-prop">qualityFirst</span>:{" "}
                    <span className="code-bool">true</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">07</span>
                  {"};"}
                </div>
              </div>

              {/* Bottom 3 Mini Metric Tiles */}
              <div className="terminal-metrics-grid">
                <div className="metric-mini-box">
                  <span className="metric-num">4+ Yrs</span>
                  <span className="metric-label">Full-Stacks</span>
                </div>
                <div className="metric-mini-box">
                  <span className="metric-num">10+</span>
                  <span className="metric-label">Live Systems</span>
                </div>
                <div className="metric-mini-box">
                  <span className="metric-num">AI + Cloud</span>
                  <span className="metric-label">Production Ready</span>
                </div>
              </div>

              <div className="hero-card-glow-line"></div>
            </div>
          </div>
        </div>
      </section>
    </Fade>
  );
}