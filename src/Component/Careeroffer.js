import React from "react";

const WhatWeOffer = () => {
  const styles = {
    container: {
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif",
      textAlign: "center",
    },
    heading: {
      fontSize: "32px",
      fontWeight: "bold",
      color: "#3c176d",
      marginBottom: "15px",
    },
    subHeading: {
      fontSize: "20px",
      fontWeight: "600",
      marginBottom: "15px",
    },
    description: {
      fontSize: "16px",
      color: "#333",
      marginBottom: "40px",
      lineHeight: "1.6",
      maxWidth: "800px",
      marginLeft: "auto",
      marginRight: "auto",
    },
    cardContainer: {
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: "20px",
    },
    card: {
      flex: "1 1 300px",
      maxWidth: "500px",
      borderRadius: "10px",
      overflow: "hidden",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      textAlign: "center",
    },
    cardImage: {
      width: "100%",
      height: "250px",
      objectFit: "cover",
    },
    cardTitle: {
      fontSize: "18px",
      fontWeight: "600",
      padding: "15px",
      background: "#fff",
    },

    // Responsive tweaks
    "@media(maxWidth:768px)": {
      heading: { fontSize: "26px" },
      subHeading: { fontSize: "18px" },
      description: { fontSize: "14px" },
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>What we offer</h2>
      <h3 style={styles.subHeading}>An opportunity to reinvent your world.</h3>
      <p style={styles.description}>
        Work with diverse and driven people on global projects that are truly
        shaping the world. Seize the opportunity to learn, grow, and realize
        your ambitions.
      </p>

      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <img
            src="https://images.pexels.com/photos/6146974/pexels-photo-6146974.jpeg"
            alt="Early Careers"
            style={styles.cardImage}
          />
          <h4 style={styles.cardTitle}>Early Careers</h4>
        </div>
        <div style={styles.card}>
          <img
            src="https://images.pexels.com/photos/1181355/pexels-photo-1181355.jpeg"
            alt="Experienced Professionals"
            style={styles.cardImage}
          />
          <h4 style={styles.cardTitle}>Experienced Professionals</h4>
        </div>
      </div>
    </div>
  );
};

export default WhatWeOffer;
