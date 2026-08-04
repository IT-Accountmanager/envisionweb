 
import React from "react";

const CareersSection = () => {
  return (
    <div style={styles.container}>
      {/* Left: Image */}
      <div style={styles.imageContainer}>
        <img
          src="/image/iia2.png"  
          alt="IIA LMS"
          style={styles.image}
        />
      </div>

      {/* Right: Text Content */}
      <div style={styles.textContainer}>
        <h2 style={styles.heading}>Join Us on IIA LMS</h2>
        <p style={styles.description}>
          Empower your workforce with Envision's <strong>IIA (International Institute Of Automate)</strong> —
          a comprehensive platform offering industry-relevant courses, interactive modules, 
          and real-time progress tracking. Get your team learning, growing, 
          and achieving from day one.
        </p>
        <button style={styles.button}>Explore Opportunities</button>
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
    textAlign:"justify",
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

export default CareersSection;
