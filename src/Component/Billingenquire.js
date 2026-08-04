import React from "react";

const Billingenquire = () => {
  return (
    <div style={styles.container}>
      {/* Left: Image */}
      <div style={styles.imageContainer}>
        <img src="/image/maamaas.png" alt="IIA LMS" style={styles.image} />
      </div>

      {/* Right: Text Content */}
      <div style={styles.textContainer}>
        <h2 style={styles.heading}>Join Us on Envision</h2>
        <p style={styles.description}>
          Empower your business with <strong>Envision's solutions</strong> —
          from industry-leading learning platforms to powerful business tools.
          One example is <strong>Maamaas</strong>, our advanced billing and
          inventory management software designed to simplify invoicing, track
          sales, manage stock, and generate insightful reports. With Envision,
          you get innovation, reliability, and results — all in one place.
        </p>

        <button style={styles.button}>Enquire Now</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 5%",
    gap: "30px",
    backgroundColor: "#f9fafb",
  },
  imageContainer: {
    flex: "1 1 350px",
    display: "flex",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    maxWidth: "500px",
    borderRadius: "8px",
    objectFit: "cover",
  },
  textContainer: {
    flex: "1 1 350px",
    maxWidth: "500px",
    textAlign: "left",
  },
  heading: {
    fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
    fontWeight: "700",
    color: "#0a1e5e",
    marginBottom: "15px",
  },
  description: {
    fontSize: "clamp(1rem, 1.5vw, 1.1rem)",
    color: "#333",
    lineHeight: 1.6,
    marginBottom: "20px",
    textAlign: "justify",
  },
  button: {
    padding: "12px 24px",
    backgroundColor: "#0a1e5e",
    color: "#00d4ff",
    fontWeight: "600",
    fontSize: "1rem",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background 0.3s ease",
  },
};

export default Billingenquire;
