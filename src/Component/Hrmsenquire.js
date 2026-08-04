import React from "react";

const HRMSEnquire = () => {
  return (
    <div style={styles.container}>
      {/* Left: Image */}
      <div style={styles.imageContainer}>
        <img src="/image/hrms l.png" alt="HRMS Enquire" style={styles.image} />
      </div>

      {/* Right: Text Content */}
      <div style={styles.textContainer}>
        <h2 style={styles.heading}>Revolutionize HR Management with Envision HRMS</h2>
        <p style={styles.description}>
          Streamline your workforce management with{" "}
          <strong>Envision HRMS</strong> — an all-in-one Human Resource
          Management System designed to simplify HR processes, automate
          workflows, and improve employee engagement. From{" "}
          <strong>recruitment and onboarding</strong> to{" "}
          <strong>payroll, performance tracking, and compliance</strong>, our
          platform ensures accuracy, transparency, and efficiency across your
          organization.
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

export default HRMSEnquire;
