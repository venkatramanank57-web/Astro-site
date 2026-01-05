import { useState } from 'react';
import BabyBg from "../assets/BabyBg.jpeg";

const BabyForm = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    babyName: '',
    gender: '',
    dob: '',
    time: '',
    place: '',
    contact: '',
    email: '',
    consultationType: 'full'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Baby Jathagam Form:', formData);
    alert('Thank you! We will contact you soon for your Baby Jathagam consultation.');
  };

  return (
    <section
      className="form-section baby-form"
      style={{
        backgroundImage: `
          linear-gradient(rgba(10,10,10,0.85), rgba(26,26,46,0.9)),
          url(${BabyBg})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">
        <div className="form-header">
          <h2 className="form-title">New Baby Jathagam Consultation</h2>
          <p className="form-subtitle">
            Welcome your little star with cosmic blessings and guidance
          </p>
        </div>

        <div className="form-wrapper">
          <form onSubmit={handleSubmit} className="consultation-form">
            <div className="form-group">
              <h3 className="form-section-title">Parent Information</h3>
              <input type="text" name="parentName" placeholder="Parent's Full Name" value={formData.parentName} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <h3 className="form-section-title">Baby Details</h3>
              <input type="text" name="babyName" placeholder="Baby's Name (if decided)" value={formData.babyName} onChange={handleChange} />
              <select name="gender" value={formData.gender} onChange={handleChange} required>
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
              <input type="time" name="time" value={formData.time} onChange={handleChange} required />
              <input type="text" name="place" placeholder="Place of Birth" value={formData.place} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <h3 className="form-section-title">Consultation Type</h3>
              <select name="consultationType" value={formData.consultationType} onChange={handleChange} required>
                <option value="full">Full Jathagam Analysis</option>
                <option value="naming">Name Suggestions Only</option>
                <option value="basic">Basic Birth Chart</option>
              </select>
            </div>

            <div className="form-group">
              <h3 className="form-section-title">Contact Information</h3>
              <input type="tel" name="contact" placeholder="Contact Number" value={formData.contact} onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
            </div>

            <button type="submit" className="submit-btn">
              Request Baby Jathagam Analysis
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BabyForm;
