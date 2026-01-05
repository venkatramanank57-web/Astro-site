import { StarIcon, HeartIcon, SparklesIcon } from '@heroicons/react/24/outline';
import ServicesBg from "../assets/ServicesBg.jpg";

const Services = () => {
  const services = [
    {
      icon: <HeartIcon className="service-icon" />,
      title: "Marriage Jathagam",
      description: "Complete compatibility analysis for harmonious relationships. Ancient Vedic techniques to find your perfect life partner.",
      features: ["Horoscope Matching", "Manglik Analysis", "Compatibility Score", "Remedial Solutions"]
    },
    {
      icon: <SparklesIcon className="service-icon" />,
      title: "New Baby Jathagam",
      description: "Detailed birth chart analysis for your newborn. Discover their life path, personality traits, and future prospects.",
      features: ["Birth Chart Creation", "Name Suggestions", "Career Guidance", "Health Predictions"]
    },
    {
      icon: <StarIcon className="service-icon" />,
      title: "Horoscope Guidance",
      description: "Personalized astrological guidance for life decisions. Navigate challenges with cosmic wisdom and clarity.",
      features: ["Life Predictions", "Career Counseling", "Health Insights", "Remedial Measures"]
    }
  ];

  return (
    <section
      id="services"
      className="services-section"
      style={{
        backgroundImage: `
          linear-gradient(rgba(10,10,10,0.85), rgba(22,33,62,0.9)),
          url(${ServicesBg})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Sacred Services</h2>
          <p className="section-subtitle">
            Ancient wisdom meets modern life guidance
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-header">
                {service.icon}
                <h3 className="service-title">{service.title}</h3>
              </div>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <button className="service-btn">Learn More</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
