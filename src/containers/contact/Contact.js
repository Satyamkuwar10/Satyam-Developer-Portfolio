import React, {useContext, useState} from "react";
import "./Contact.scss";
import {contactInfo, socialMediaLinks} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

const EMAILJS_SERVICE_ID = "service_t43eozs";
const EMAILJS_TEMPLATE_ID = "template_pj8q3zb";
const EMAILJS_PUBLIC_KEY = "kGWN2NvTwsDaNeYf6";

export default function Contact() {
  const {isDark} = useContext(StyleContext);

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    from_name: "",
    reply_to: "",
    inquiry_type: "Full-Stack Web Development",
    message: ""
  });
  const [status, setStatus] = useState({
    submitting: false,
    sent: false,
    error: ""
  });

  const email = contactInfo.email_address || "kuwarsatyam84@gmail.com";

  const updateSpotlight = (element, clientX, clientY) => {
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--x", `${clientX - rect.left}px`);
    element.style.setProperty("--y", `${clientY - rect.top}px`);
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleChange = e => {
    const {name, value} = e.target;
    setFormData(prev => ({...prev, [name]: value}));
  };

  const buildGmailComposeUrl = () => {
    const subject = encodeURIComponent(
      `[${formData.inquiry_type}] Inquiry from ${
        formData.from_name || "Portfolio Visitor"
      }`
    );
    const body = encodeURIComponent(
      `Name: ${formData.from_name}\nEmail: ${formData.reply_to}\nTopic: ${formData.inquiry_type}\n\n${formData.message}`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      email
    )}&su=${subject}&body=${body}`;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (
      !formData.from_name.trim() ||
      !formData.reply_to.trim() ||
      !formData.message.trim()
    ) {
      setStatus({
        submitting: false,
        sent: false,
        error: "Please fill in your name, email, and message."
      });
      return;
    }

    setStatus({submitting: true, sent: false, error: ""});

    try {
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            lib_version: "4.4.1",
            service_id: EMAILJS_SERVICE_ID,
            template_id: EMAILJS_TEMPLATE_ID,
            user_id: EMAILJS_PUBLIC_KEY,
            template_params: {
              name: formData.from_name,
              from_name: formData.from_name,
              email: formData.reply_to,
              from_email: formData.reply_to,
              reply_to: formData.reply_to,
              title: formData.inquiry_type,
              subject: formData.inquiry_type,
              message: `[${formData.inquiry_type}]\n\n${formData.message}`,
              to_name: "Satyam Kuwar",
              to_email: email
            }
          })
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          errorText || `EmailJS returned status ${response.status}`
        );
      }

      setStatus({submitting: false, sent: true, error: ""});
      setFormData({
        from_name: "",
        reply_to: "",
        inquiry_type: "Full-Stack Web Development",
        message: ""
      });
    } catch (err) {
      const isBlockedOrOffline =
        err instanceof TypeError &&
        err.message.toLowerCase().includes("failed to fetch");

      setStatus({
        submitting: false,
        sent: false,
        error: isBlockedOrOffline
          ? "Request blocked by browser shield/ad-blocker or offline connection. Disable ad-blocker for localhost or click 'Open in Gmail' below."
          : `EmailJS Error: ${err.message}. You can also click 'Open in Gmail' below.`
      });
    }
  };

  const socialItems = [
    {
      label: "GitHub",
      handle: "@Satyamkuwar10",
      url: socialMediaLinks.github,
      icon: "fab fa-github",
      accent: "github"
    },
    {
      label: "LinkedIn",
      handle: "/in/satyamkuwar",
      url: socialMediaLinks.linkedin,
      icon: "fab fa-linkedin-in",
      accent: "linkedin"
    },
    {
      label: "X (Twitter)",
      handle: "@SATYAMKUWAR10",
      url: socialMediaLinks.twitter,
      icon: "fab fa-twitter",
      accent: "twitter"
    },
    {
      label: "Instagram",
      handle: "@kuwarsatyam_15",
      url: socialMediaLinks.instagram,
      icon: "fab fa-instagram",
      accent: "instagram"
    }
  ].filter(item => Boolean(item.url));

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main contact-margin-top" id="contact">
        <div className="contact-section-wrapper">
          {/* Header */}
          <div className="contact-header-block">
            <h1
              className={isDark ? "dark-mode contact-title" : "contact-title"}
            >
              {contactInfo.title}
            </h1>
            <p
              className={
                isDark
                  ? "dark-mode subTitle contact-subtitle"
                  : "subTitle contact-subtitle"
              }
            >
              {contactInfo.subtitle}
            </p>
          </div>

          {/* 2-Column Modern Split Grid */}
          <div className="contact-grid-container">
            {/* Left Card: Direct Contact Details & Social Profiles */}
            <div
              onMouseMove={e =>
                updateSpotlight(e.currentTarget, e.clientX, e.clientY)
              }
              className={
                isDark
                  ? "dark-mode contact-glow-card contact-info-panel"
                  : "contact-glow-card contact-info-panel"
              }
            >
              <div className="contact-availability-badge">
                <span className="status-pulse-dot"></span>
                <span>
                  {contactInfo.availability ||
                    "Open for Freelance & Full-Time Opportunities"}
                </span>
              </div>

              <h2 className="contact-panel-heading">
                Let’s Build Something Reliable &amp; Scalable
              </h2>
              <p className="contact-panel-bio">
                Whether you need a high-converting Next.js/MERN web application,
                end-to-end QA &amp; API test automation, or custom AI/n8n
                workflows, reach out directly and I’ll respond within 24 hours.
              </p>

              {/* Info Detail Rows */}
              <div className="contact-details-list">
                <div className="contact-detail-box">
                  <div className="contact-detail-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="contact-detail-text">
                    <span className="contact-detail-label">Direct Email</span>
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                        email
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-detail-value link"
                    >
                      {email}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={handleCopyEmail}
                    title="Copy email address"
                  >
                    <i className={copied ? "fas fa-check" : "fas fa-copy"}></i>
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <div className="contact-detail-box">
                  <div className="contact-detail-icon">
                    <i className="fas fa-briefcase"></i>
                  </div>
                  <div className="contact-detail-text">
                    <span className="contact-detail-label">
                      Role &amp; Agency
                    </span>
                    <span className="contact-detail-value">
                      {contactInfo.roleSummary ||
                        "Full-Stack Developer, QA Engineer & Founder at Nineup Solutions"}
                    </span>
                  </div>
                </div>

                <div className="contact-detail-box">
                  <div className="contact-detail-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="contact-detail-text">
                    <span className="contact-detail-label">Location</span>
                    <span className="contact-detail-value">
                      {contactInfo.location ||
                        "Surat, Gujarat, India (Remote Worldwide)"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Profile Cards */}
              <div className="contact-socials-wrapper">
                <span className="contact-socials-heading">
                  Connect on Social &amp; Coding Profiles
                </span>
                <div className="contact-socials-grid">
                  {socialItems.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`contact-social-tile ${social.accent}`}
                    >
                      <i className={social.icon}></i>
                      <div className="social-tile-meta">
                        <span className="social-tile-name">{social.label}</span>
                        <span className="social-tile-handle">
                          {social.handle}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="contact-bottom-glow-line"></div>
            </div>

            {/* Right Card: Interactive Direct Message Form */}
            <div
              onMouseMove={e =>
                updateSpotlight(e.currentTarget, e.clientX, e.clientY)
              }
              className={
                isDark
                  ? "dark-mode contact-glow-card contact-form-panel"
                  : "contact-glow-card contact-form-panel"
              }
            >
              <h2 className="contact-panel-heading">Send a Direct Message</h2>
              <p className="contact-form-subtext">
                Fill out the form below to send a message straight to my inbox.
              </p>

              <form onSubmit={handleSubmit} className="contact-modern-form">
                <div className="contact-form-row">
                  <div className="contact-input-group">
                    <label htmlFor="from_name">Your Name</label>
                    <input
                      id="from_name"
                      type="text"
                      name="from_name"
                      placeholder="e.g. Rohan Sharma"
                      value={formData.from_name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-input-group">
                    <label htmlFor="reply_to">Your Email</label>
                    <input
                      id="reply_to"
                      type="email"
                      name="reply_to"
                      placeholder="you@company.com"
                      value={formData.reply_to}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contact-input-group">
                  <label htmlFor="inquiry_type">What are we building?</label>
                  <select
                    id="inquiry_type"
                    name="inquiry_type"
                    value={formData.inquiry_type}
                    onChange={handleChange}
                  >
                    <option value="Full-Stack Web Development">
                      Full-Stack Web Development (React / Next.js / MERN)
                    </option>
                    <option value="QA & Test Automation">
                      QA Engineering, Manual &amp; API Test Automation
                    </option>
                    <option value="AI / ML & n8n Automation">
                      AI / ML Integration &amp; n8n Workflow Automation
                    </option>
                    <option value="Freelance / Agency Project">
                      Freelance / Nineup Solutions Agency Inquiry
                    </option>
                    <option value="Full-Time Opportunity">
                      Full-Time Role / Interview Opportunity
                    </option>
                    <option value="General Inquiry">General Hello</option>
                  </select>
                </div>

                <div className="contact-input-group">
                  <label htmlFor="message">Project Details or Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Tell me about your project scope, timeline, or role..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {status.sent && (
                  <div className="contact-feedback-banner success">
                    <i className="fas fa-check-circle"></i>
                    <span>
                      Message sent! Thanks for reaching out—Satyam will get back
                      to you shortly.
                    </span>
                  </div>
                )}

                {status.error && (
                  <div className="contact-feedback-banner error">
                    <i className="fas fa-exclamation-circle"></i>
                    <span>{status.error}</span>
                  </div>
                )}

                <div className="contact-form-actions">
                  <button
                    type="submit"
                    className="contact-submit-btn"
                    disabled={status.submitting}
                  >
                    <i
                      className={
                        status.submitting
                          ? "fas fa-spinner fa-spin"
                          : "fas fa-paper-plane"
                      }
                    ></i>
                    <span>
                      {status.submitting ? "Sending..." : "Send Message"}
                    </span>
                  </button>

                  <a
                    href={buildGmailComposeUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-gmail-btn"
                  >
                    <i className="fas fa-envelope-open-text"></i>
                    <span>Open in Gmail</span>
                  </a>
                </div>
              </form>

              <div className="contact-bottom-glow-line"></div>
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}