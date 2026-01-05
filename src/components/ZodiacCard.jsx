const ZodiacCard = ({ sign }) => {
  return (
    <div className="zodiac-card">
      <div className="zodiac-image">
        <img src={sign.image} alt={sign.english} />
        <div className="zodiac-symbol">{sign.symbol}</div>
      </div>
      <div className="zodiac-content">
        <h3 className="zodiac-name">{sign.name}</h3>
        <p className="zodiac-english">{sign.english}</p>
        <div className="zodiac-details">
          <span className="zodiac-element">{sign.element}</span>
          <span className="zodiac-dates">{sign.dates}</span>
        </div>
      </div>
    </div>
  );
};

export default ZodiacCard;