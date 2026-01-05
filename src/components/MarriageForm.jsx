import { useState } from 'react';
import MarriageBg from "../assets/MarriageBg.jpeg";

const MarriageForm = () => {
  const [formData, setFormData] = useState({
    brideName: '',
    brideDob: '',
    brideTime: '',
    bridePlace: '',
    groomName: '',
    groomDob: '',
    groomTime: '',
    groomPlace: '',
    contact: '',
    email: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Marriage Jathagam Form:', formData);
    alert('Thank you! We will contact you soon for your Marriage Jathagam consultation.');
  };

  return (
    <section
      className="form-section marriage-form"
      style={{
        backgroundImage: `
          linear-gradient(rgba(10,10,10,0.85), rgba(22,33,62,0.9)),
          url(${MarriageBg})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">
        <div className="form-header">
          <h2 className="form-title">Marriage Jathagam Consultation</h2>
          <p className="form-subtitle">
            Get detailed compatibility analysis for a blessed union
          </p>
        </div>

        <div className="form-wrapper">
          <form onSubmit={handleSubmit} className="consultation-form">
            <div className="form-row">
              <div className="form-group">
                <h3 className="form-section-title">Bride Details</h3>
                <input type="text" name="brideName" placeholder="Bride's Full Name" value={formData.brideName} onChange={handleChange} required />
                <input type="date" name="brideDob" value={formData.brideDob} onChange={handleChange} required />
                <input type="time" name="brideTime" value={formData.brideTime} onChange={handleChange} required />
                <input type="text" name="bridePlace" placeholder="Place of Birth" value={formData.bridePlace} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <h3 className="form-section-title">Groom Details</h3>
                <input type="text" name="groomName" placeholder="Groom's Full Name" value={formData.groomName} onChange={handleChange} required />
                <input type="date" name="groomDob" value={formData.groomDob} onChange={handleChange} required />
                <input type="time" name="groomTime" value={formData.groomTime} onChange={handleChange} required />
                <input type="text" name="groomPlace" placeholder="Place of Birth" value={formData.groomPlace} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <h3 className="form-section-title">Contact Information</h3>
              <input type="tel" name="contact" placeholder="Contact Number" value={formData.contact} onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
            </div>

            <button type="submit" className="submit-btn">
              Request Marriage Jathagam Analysis
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default MarriageForm;
