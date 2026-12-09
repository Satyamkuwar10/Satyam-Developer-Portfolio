import React, {useContext, useState, useEffect, useCallback} from "react";
import "./Blog.scss";
import {blogSection} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

const ReviewerAvatar = ({src, name}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = name
    .split(" ")
    .map(part => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (!src || imgFailed) {
    return (
      <div className="review-avatar-fallback" aria-hidden="true">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      className="review-avatar-img"
      loading="lazy"
      onError={() => setImgFailed(true)}
    />
  );
};

export default function Blogs() {
  const {isDark} = useContext(StyleContext);
  const reviews = blogSection.reviews || [];

  const getCardsPerView = () => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1120) return 2;
    return 3;
  };

  const [cardsPerView, setCardsPerView] = useState(getCardsPerView);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  const maxIndex = Math.max(0, reviews.length - cardsPerView);

  useEffect(() => {
    const handleResize = () => {
      const nextPerView = getCardsPerView();
      setCardsPerView(nextPerView);
      setCurrentIndex(prev =>
        Math.min(prev, Math.max(0, reviews.length - nextPerView))
      );
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [reviews.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || maxIndex <= 0) return;
    const timer = setInterval(handleNext, 4500);
    return () => clearInterval(timer);
  }, [isPaused, maxIndex, handleNext]);

  if (!blogSection.display || reviews.length === 0) {
    return null;
  }

  const updateSpotlight = (element, clientX, clientY) => {
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--x", `${clientX - rect.left}px`);
    element.style.setProperty("--y", `${clientY - rect.top}px`);
  };

  const handleTouchStart = e => {
    setIsPaused(true);
    if (e.touches && e.touches[0]) {
      setTouchStartX(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = e => {
    setIsPaused(false);
    if (touchStartX === null || !e.changedTouches || !e.changedTouches[0]) {
      return;
    }
    const diffX = touchStartX - e.changedTouches[0].clientX;
    if (diffX > 45) {
      handleNext();
    } else if (diffX < -45) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  const slideWidthPercent = 100 / cardsPerView;

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="reviews">
        <div className="reviews-section-wrapper">
          {/* Section Heading */}
          <div className="reviews-header-text">
            <h1
              className={
                isDark ? "dark-mode reviews-heading" : "reviews-heading"
              }
            >
              {blogSection.title}
            </h1>
            <p
              className={
                isDark
                  ? "dark-mode subTitle reviews-subtitle"
                  : "subTitle reviews-subtitle"
              }
            >
              {blogSection.subtitle}
            </p>
          </div>

          {/* Carousel Container with Middle Left/Right Navigation Arrows */}
          <div
            className="reviews-carousel-wrapper"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Middle-Left Arrow Button */}
            <button
              type="button"
              className={
                isDark
                  ? "dark-mode slider-arrow-btn prev"
                  : "slider-arrow-btn prev"
              }
              onClick={handlePrev}
              aria-label="Previous review"
            >
              <i className="fas fa-chevron-left"></i>
            </button>

            {/* Cards Viewport (Strictly Clips Beyond 3 Cards) */}
            <div className="reviews-slider-viewport">
              <div
                className="reviews-slider-track"
                style={{
                  transform: `translateX(-${
                    currentIndex * slideWidthPercent
                  }%)`
                }}
              >
                {reviews.map((review, index) => (
                  <div
                    key={index}
                    className="review-slide-item"
                    style={{
                      flex: `0 0 ${slideWidthPercent}%`,
                      width: `${slideWidthPercent}%`,
                      maxWidth: `${slideWidthPercent}%`
                    }}
                  >
                    <div
                      onMouseMove={e =>
                        updateSpotlight(e.currentTarget, e.clientX, e.clientY)
                      }
                      className={
                        isDark
                          ? "dark-mode review-glow-card"
                          : "review-glow-card"
                      }
                    >
                      {/* Top Row: Stars & Verified Badge */}
                      <div className="review-card-top">
                        <div
                          className="review-stars"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {Array.from({length: review.rating || 5}).map(
                            (_, starIdx) => (
                              <i key={starIdx} className="fas fa-star"></i>
                            )
                          )}
                        </div>

                        <span className="review-verified-badge">
                          <i className="fas fa-check-circle"></i> Verified
                        </span>
                      </div>

                      {/* Testimonial Quote */}
                      <p className="review-quote-text">“{review.quote}”</p>

                      {/* Reviewer Profile Footer */}
                      <div className="review-author-footer">
                        <div className="review-author-row">
                          <ReviewerAvatar
                            src={review.avatar}
                            name={review.name}
                          />
                          <div className="review-author-info">
                            <h3 className="review-author-name">
                              {review.name}
                            </h3>
                            <span className="review-author-role">
                              {review.role}
                            </span>
                          </div>
                        </div>

                        {review.project && (
                          <div className="review-project-tag">
                            {review.project}
                          </div>
                        )}
                      </div>

                      <div className="review-bottom-glow-line"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Middle-Right Arrow Button */}
            <button
              type="button"
              className={
                isDark
                  ? "dark-mode slider-arrow-btn next"
                  : "slider-arrow-btn next"
              }
              onClick={handleNext}
              aria-label="Next review"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>

          {/* Pagination Dots & Counter */}
          <div className="reviews-pagination-bar">
            <div className="reviews-dots">
              {Array.from({length: maxIndex + 1}).map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => setCurrentIndex(dotIdx)}
                  className={
                    dotIdx === currentIndex
                      ? "review-dot active"
                      : isDark
                      ? "dark-mode review-dot"
                      : "review-dot"
                  }
                  aria-label={`Go to review slide ${dotIdx + 1}`}
                />
              ))}
            </div>
            <span
              className={
                isDark ? "dark-mode reviews-counter" : "reviews-counter"
              }
            >
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(maxIndex + 1).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </Fade>
  );
}