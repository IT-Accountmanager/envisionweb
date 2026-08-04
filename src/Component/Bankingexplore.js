import React from "react";

const FinancialServices = () => {
  const services = [
    {
      title: "Banking & Capital Markets",
      desc: "Through our cutting-edge digital solutions and industry predictions, we can help you streamline internal operations and transform the way your customers finance, spend, invest and save.",
      color: "#7AC943",
    },
    {
      title: "Insurance",
      desc: "As insurance regulations become strict and customer behaviours shift, we can help you to deliver on the future of insurance through scalable, digital solutions grounded in insights.",
      color: "#3FA34D",
    },
    {
      title: "Investment Management",
      desc: "Through our trusted Financial Advisory Services practices, we enable the transition life cycle and can help organisations like yours manage investments with minimal disruption to portfolios.",
      color: "#00A7C4",
    },
    {
      title: "Real Estate",
      desc: "Across the spectrum of real estate, we tap into our experience to deliver solutions that can address how companies finance, invest, build and use their real estate.",
      color: "#0077B6",
    },
  ];

  const styles = {
    container: {
      padding: "40px",
      textAlign: "center",
      background: "#f8f9fa",
    },
    heading: {
      fontSize: "28px",
      marginBottom: "30px",
      fontWeight: "bold",
      letterSpacing: "0px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))",
      gap: "20px",
    },
    card: {
      background: "#fff",
      borderRadius: "8px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      padding: "20px",
      textAlign: "left",
      position: "relative",
      overflow: "hidden",
      cursor: "pointer",
      transition: "all 0.3s ease",
      borderLeft: "8px solid transparent",
      height:"250px",
    },
    title: {
      fontSize: "18px",
      fontWeight: "600",
      marginBottom: "15px",
    },
    desc: {
      fontSize: "15px",
      marginBottom: "20px",
      lineHeight: "1.6",
      textAlign: "justify",
    },
    link: {
      fontSize: "14px",
      fontWeight: "600",
      color: "#0077b6",
      textDecoration: "none",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Explore the Financial Services Industry</h2>
      <div style={styles.grid}>
        {services.map((service, index) => (
          <div
            key={index}
            style={{ ...styles.card, borderLeft: `8px solid ${service.color}` }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderLeft = `16px solid ${service.color}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderLeft = `8px solid ${service.color}`;
            }}
          >
            <h3 style={styles.title}>{service.title}</h3>
            <p style={styles.desc}>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FinancialServices;
