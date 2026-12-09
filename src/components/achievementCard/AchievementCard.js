import React, {useState} from "react";
import "./AchievementCard.scss";

const imagesContext = require.context(
  "../../assets/images",
  false,
  /\.(png|jpe?g|webp|gif|svg)$/i
);

const resolveCertImage = cardInfo => {
  if (cardInfo.image) {
    return cardInfo.image;
  }
  if (!cardInfo.imageKey) {
    return null;
  }

  const target = cardInfo.imageKey.toLowerCase().trim();
  const keys = imagesContext.keys();

  const matchedKey = keys.find(key => {
    const baseName = key
      .replace(/^\.\//, "")
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .trim();
    return baseName === target;
  });

  return matchedKey ? imagesContext(matchedKey) : null;
};

export default function AchievementCard({cardInfo, isDark, index = 0}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const resolvedImg = resolveCertImage(cardInfo);
  const cardNumber = String(index + 1).padStart(2, "0");

  const updateSpotlight = (element, clientX, clientY) => {
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--x", `${clientX - rect.left}px`);
    element.style.setProperty("--y", `${clientY - rect.top}px`);
  };

  function openUrlInNewTab(url, name) {
    if (!url) {
      console.log(`URL for ${name} not found`);
      return;
    }
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (win) {
      win.focus();
    }
  }

  return (
    <>
      <div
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
          isDark ? "dark-mode cert-glow-card" : "cert-glow-card"
        }
      >
        {/* Top Numbered Header Matching Proficiency & Education Cards */}
        <div className="cert-card-header">
          <div className="cert-header-left">
            <span className="cert-card-number">{cardNumber}</span>
            <div className="cert-title-group">
              <h2 className="cert-card-title">{cardInfo.title}</h2>
              {cardInfo.issuer && (
                <span className="cert-issuer-text">{cardInfo.issuer}</span>
              )}
            </div>
          </div>

          {cardInfo.issueDate && (
            <span className="cert-date-badge">{cardInfo.issueDate}</span>
          )}
        </div>

        {/* Certificate Image Frame */}
        <div
          className="cert-image-frame"
          onClick={() => resolvedImg && setIsModalOpen(true)}
        >
          {resolvedImg ? (
            <img
              src={resolvedImg}
              alt={cardInfo.imageAlt || cardInfo.title}
              className="cert-preview-img"
            />
          ) : (
            <div className="cert-fallback-banner">
              <i className="fas fa-certificate"></i>
              <span>{cardInfo.title}</span>
            </div>
          )}

          {resolvedImg && (
            <div className="cert-hover-overlay">
              <button
                type="button"
                className="cert-preview-btn"
                onClick={e => {
                  e.stopPropagation();
                  setIsModalOpen(true);
                }}
              >
                <i className="fas fa-expand-alt"></i> Preview Certificate
              </button>
            </div>
          )}
        </div>

        {/* Description & Credential Pill */}
        <div className="cert-card-body">
          <p className="cert-desc-text">{cardInfo.description}</p>

          {cardInfo.credentialId && (
            <div className="cert-credential-pill">
              <span className="cert-credential-dot"></span>
              <span className="cert-credential-label">
                Certificate ID: <strong>{cardInfo.credentialId}</strong>
              </span>
            </div>
          )}
        </div>

        {/* Bottom Action Buttons & Glowing Accent Bar */}
        <div className="cert-card-footer">
          <div className="cert-footer-actions">
            {cardInfo.footer &&
              cardInfo.footer.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  className={
                    i === 0 ? "cert-action-btn primary" : "cert-action-btn secondary"
                  }
                  onClick={() => openUrlInNewTab(v.url, v.name)}
                >
                  <i
                    className={
                      i === 0
                        ? "fas fa-external-link-alt"
                        : "fas fa-shield-alt"
                    }
                  ></i>
                  {v.name}
                </button>
              ))}
          </div>
          <div className="cert-bottom-glow-line"></div>
        </div>
      </div>

      {/* Full-Screen Certificate Modal */}
      {isModalOpen && resolvedImg && (
        <div
          className="cert-modal-backdrop"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className={isDark ? "dark-mode cert-modal-box" : "cert-modal-box"}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close certificate preview"
            >
              &times;
            </button>
            <img
              src={resolvedImg}
              alt={cardInfo.imageAlt || cardInfo.title}
              className="cert-modal-full-img"
            />
          </div>
        </div>
      )}
    </>
  );
}