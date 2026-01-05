import { useState, useEffect } from "react";
import AstroImg from "../assets/Astroimg.png";
import GeminiBg from "../assets/bg.jpg";

const Hero = () => {
  const texts = [
    "Discover Your Cosmic Journey",
    "Ancient Wisdom, Modern Guidance",
    "Unlock the Secrets of Stars",
  ];

  const [currentText, setCurrentText] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)),
          url(${GeminiBg})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="zodiac-wheel">
          <div className="wheel-inner">
            <img
              src={AstroImg}
              alt="Zodiac Wheel"
              style={{
                width: "85%",
                height: "85%",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          </div>
        </div>

        <div className="hero-text">
          <h1 className="hero-title">{texts[currentText]}</h1>
          <p className="hero-subtitle">
            Professional Astrology Services for Life's Important Moments
          </p>

          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() =>
                document
                  .getElementById("services")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Services
            </button>

            <button
              className="btn-secondary"
              onClick={() =>
                document
                  .getElementById("zodiac")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Zodiac Signs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
