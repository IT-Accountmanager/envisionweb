import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  const fullText = "Your challenges. Our solutions.";
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);
  const [animateImage, setAnimateImage] = useState(false);

  const sectionRef = useRef(null);

  // Typing effect
  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + fullText.charAt(index));
        setIndex(index + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, fullText]);

  // Scroll animation with IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimateImage(true);
          }
        });
      },
      { threshold: 0.3 } // triggers when 30% of section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Inline styles
  const styles = {
    container: {
      minHeight: "60vh",
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: "rgba(2,82,97,0.8)",
      padding: "40px",
      flexWrap: "wrap",
    },
    left: {
      flex: "1 1 400px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      textAlign: "left",
      padding: "20px",
    },
    heading: {
      fontSize: "2.8rem",
      fontWeight: "bold",
      color: "#fff",
      marginBottom: "20px",
      letterSpacing:"0px",
    },
    paragraph: {
      fontSize: "18px",
      color: "white",
      maxWidth: "500px",
      marginBottom: "40px",
      lineHeight: "1.5",
    },
    buttonGroup: {
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
    },
    button: {
      padding: "12px 30px",
      border: "2px solid #ffd700",
      borderRadius: "30px",
      fontSize: "1rem",
      fontWeight: "bold",
      color: "#ffd700",
      background: "transparent",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    buttonHover: {
      background:"#ffd700",
      color: "#fff",
    },
    right: {
      flex: "1 1 400px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    },
    image: {
      width: "100%",
      maxWidth: "500px",
      borderRadius: "10px",
      boxShadow: "0px 8px 20px rgba(0,0,0,0.5)",
      transform: animateImage ? "translateY(0)" : "translateY(-100px)",
      opacity: animateImage ? 1 : 0,
      transition: "all 1s ease",
    },
  };

  // Custom button with hover effect
  const HoverButton = ({ text, onClick }) => {
    const [hover, setHover] = useState(false);
    return (
      <button
        style={hover ? { ...styles.button, ...styles.buttonHover } : styles.button}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={onClick}
      >
        {text}
      </button>
    );
  };

  return (
    <div style={styles.container} ref={sectionRef}>
      {/* Left Section */}
      <div style={styles.left}>
        <h1 style={styles.heading}>{displayedText}</h1>
        <p style={styles.paragraph}>
          We help businesses work better by empowering them with proven data,
          technology, and AI solutions.
        </p>
        <div style={styles.buttonGroup}>
          {/* <HoverButton
            text="EXPLORE ALL SERVICES"
            // onClick={() => navigate("/services")}
          /> */}
          {/* <HoverButton
            text="EXPLORE ALL INDUSTRIES"
            // onClick={() => navigate("/industries")}
          /> */}
        </div>
      </div>

      {/* Right Section - Image */}
      <div style={styles.right}>
        <img
          src="/image/our-solutions.jpg"
          alt="Business Solutions"
          style={styles.image}
        />
      </div>
    </div>
  );
};

export default HeroSection;


 