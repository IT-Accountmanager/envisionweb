import React, { useState } from "react";
import "./ContactSection.css"; // We'll create this for styling

const ContactSection = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted:", formData);
    alert("Message sent successfully!");
    // Reset form if needed
    // setFormData({ firstName: "", lastName: "", email: "", company: "", message: "" });
  };

  return (
    <div className="contact-section">
      {/* Left Column - Contact Info */}
      <div className="contact-info">
        <h2 className="contact-heading">VISIT</h2>
        <p className="contact-detail">
          #913, Manjeera Trinity Corporate, 9th Floor,<br />
          KPHB, Hyderabad, TS 500085
        </p>

        <h2 className="contact-heading">CALL</h2>
        <p className="contact-detail">+91 9063906314</p>

        <h2 className="contact-heading">EMAIL</h2>
        <p className="contact-detail">info@envision.com</p>

        {/* Map placeholder - you can embed an actual map if needed */}
        <div className="map-placeholder">
          <p>
            <span role="img" aria-label="map">📍</span> Envision Group - Hyderabad
          </p>
          <p className="map-sub">
            Manjeera Trinity Corporate, KPHB
          </p>
          <p className="map-credit">
            Report a problem | OpenStreetMap contributors
          </p>
        </div>
      </div>

      {/* Right Column - Contact Form */}
      <div className="contact-form-wrapper">
        <h2 className="form-heading">Send a message</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">FIRST NAME</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">LAST NAME</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">EMAIL</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="company">COMPANY</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">MESSAGE</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="send-btn">Send</button>
        </form>
      </div>
    </div>
  );
};

export default ContactSection;