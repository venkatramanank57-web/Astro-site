import FooterBg from "../assets/FooterBg.jpeg";

const Footer = () => {
  return (
    <footer
      className="footer"
      style={{
        backgroundImage: `
          linear-gradient(rgba(10,10,10,0.9), rgba(26,26,46,0.95)),
          url(${FooterBg})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Cosmic Astrology</h3>
            <p className="footer-text">
              Your trusted guide to celestial wisdom and life guidance through ancient Vedic astrology.
            </p>
            <div className="cosmic-decoration">✦ ✧ ⋆ ✦ ✧ ⋆</div>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Services</h4>
            <ul className="footer-links">
              <li>Marriage Jathagam</li>
              <li>New Baby Jathagam</li>
              <li>Horoscope Guidance</li>
              <li>Career Consultation</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Contact</h4>
            <div className="footer-contact">
              <p>📞 +91 3947975849</p>
              <p>📧 info@cosmicastrology.com</p>
              <p>🌟 Available 24/7 for consultations</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; 2024 Cosmic Astrology. All rights reserved. | Guided by the stars, blessed by tradition.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
