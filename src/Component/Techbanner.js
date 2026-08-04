import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const FinancialServices = () => {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Trigger animation when component mounts
    setAnimate(true);
  }, []);

  const styles = {
    container: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "50px",
      backgroundColor: "#000",
      color: "white",
      flexWrap: "wrap",
    },
    left: {
      flex: "1 1 400px",
      padding: "20px",
    },
    heading: {
      fontSize: "36px",
      fontWeight: "bold",
      marginBottom: "20px",
      letterSpacing:"0px",
    },
    text: {
      fontSize: "18px",
      lineHeight: "1.6",
      marginBottom: "30px",
      textAlign:"justify",
    },
    buttonContainer: {
      display: "flex",
      gap: "15px",
      flexWrap: "wrap",
    },
    button: {
      padding: "12px 25px",
      borderRadius: "25px",
      border: "none",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "0.3s ease",
    },
    contactBtn: {
      backgroundColor: "#0078b7",
      color: "white",
    },
    right: {
      flex: "1 1 400px",
      textAlign: "center",
      overflow: "hidden",
    },
    image: {
      maxWidth: "100%",
      height: "auto",
      transform: animate ? "translateY(0)" : "translateY(-100px)",
      opacity: animate ? 1 : 0,
      transition: "all 1s ease-in-out",
      borderRadius:"20PX",
    },

    // Responsive
    "@media (maxWidth: 768px)": {
      container: {
        flexDirection: "column",
        textAlign: "center",
      },
      left: {
        padding: "10px",
      },
      right: {
        marginTop: "20px",
      },
    },
  };

  return (
    <div style={styles.container}>
      {/* Left Section */}
      <div style={styles.left}>
        <h1 style={styles.heading}>Technology, Media & Telecommunications</h1>
        <p style={styles.text}>
          When it comes to disruptive, groundbreaking innovation, the leaders in
          technology, media and telecommunications have a corner on cool. The
          industry’s impossibly crazy ideas inspire people, transform commerce
          and convert naysayers. Ready to thrive in a digital world? Deloitte
          will help you to set the pace, uncover opportunities and spark growth.
          Together, we’re built for this.
        </p>
        <div style={styles.buttonContainer}>
          <button
            style={{ ...styles.button, ...styles.contactBtn }}
            onClick={() => navigate("/contactus")} // Redirect
          >
            Contact us
          </button>
        </div>
      </div>

      {/* Right Section */}
      <div style={styles.right}>
        <img
          src="/image/tech,media ban.jpg"
          alt="Financial Services"
          style={styles.image}
        />
      </div>
    </div>
  );
};

export default FinancialServices;
