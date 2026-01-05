import { zodiacSigns } from '../data/zodiacData';
import ZodiacCard from './ZodiacCard';
import ZodiacBg from "../assets/ZodiacBg.jpg";

const Zodiac = () => {
  return (
    <section
      id="zodiac"
      className="zodiac-section"
      style={{
        backgroundImage: `
          linear-gradient(rgba(10,10,10,0.85), rgba(26,26,46,0.9)),
          url(${ZodiacBg})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">The Twelve Rasigam</h2>
          <p className="section-subtitle">
            Discover the celestial influences that shape your destiny
          </p>
        </div>

        <div className="zodiac-grid">
          {zodiacSigns.map((sign) => (
            <ZodiacCard key={sign.id} sign={sign} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Zodiac;
