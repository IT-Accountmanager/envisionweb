import React, { useState, useEffect } from "react";

const Services = () => {
  const [activeTab, setActiveTab] = useState("Technology");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 800);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const data = {
    Technology: [
      {
        title: "Cloud & Infrastructure",
        desc: "Helping enterprises modernize IT with scalable cloud solutions, resilient infrastructures, and cost-efficient digital ecosystems.",
        color: "#e3f2fd",
      },
      {
        title: "Artificial Intelligence & Automation",
        desc: "Leveraging AI, ML, and automation to deliver smarter business insights, predictive analytics, and seamless process optimization.",
        color: "#fff3e0",
      },
      {
        title: "Cybersecurity Solutions",
        desc: "End-to-end security services to protect enterprises from evolving digital threats and safeguard customer trust.",
        color: "#f3e5f5",
      },
    ],
    Telecommunications: [
      {
        title: "5G & Network Transformation",
        desc: "Driving the adoption of 5G, IoT, and next-gen connectivity to enable smarter cities, industries, and customer experiences.",
        color: "#e8f5e9",
      },
      {
        title: "OSS & BSS Modernization",
        desc: "Reimagining operational and business support systems to accelerate service delivery, improve efficiency, and boost agility.",
        color: "#fce4ec",
      },
      {
        title: "Digital Customer Experience",
        desc: "Empowering telecom companies with platforms that deliver personalized, real-time, and immersive customer journeys.",
        color: "#ede7f6",
      },
    ],
    Media: [
      {
        title: "Content Distribution & Streaming",
        desc: "Innovative media platforms to deliver high-quality, scalable, and interactive streaming experiences worldwide.",
        color: "#fff9c4",
      },
      {
        title: "Digital Advertising & Monetization",
        desc: "Enabling broadcasters and media companies to maximize revenue with data-driven advertising and audience analytics.",
        color: "#c8e6c9",
      },
      {
        title: "Immersive Media & AR/VR",
        desc: "Shaping the future of storytelling with augmented reality, virtual reality, and interactive media solutions.",
        color: "#ffcdd2",
      },
    ],
  };

  const styles = {
    container: {
      padding: "40px",
      fontFamily: "Arial, sans-serif",
      maxWidth: "100%",
      margin: "0 auto",
      backgroundColor: "white",
    },
    heading: {
      fontSize: "36px",
      fontWeight: "bold",
      marginBottom: "20px",
      textAlign: "left",
    },
    tabs: {
      display: "flex",
      gap: "30px",
      marginBottom: "30px",
      flexWrap: "wrap",
    },
    tab: (isActive) => ({
      fontSize: "18px",
      fontWeight: isActive ? "bold" : "normal",
      cursor: "pointer",
      borderBottom: isActive ? "2px solid red" : "none",
      color: isActive ? "#000" : "gray",
      paddingBottom: "5px",
      transition: "0.3s",
    }),
    cards: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "20px",
    },
    card: (bgColor, index) => ({
      background: bgColor,
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      transform: animate
        ? `translateY(${index % 2 === 0 ? "30px" : "-30px"})`
        : "translateY(0)",
      opacity: animate ? 0 : 1,
      animation: animate ? `waveIn 0.8s ease forwards ${index * 0.2}s` : "none",
      minHeight: "230px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    }),
    cardTitle: {
      fontSize: "20px",
      fontWeight: "bold",
      marginBottom: "15px",
      letterSpacing: "0px",
    },
    cardText: {
      fontSize: "16px",
      lineHeight: "1.5",
      marginBottom: "15px",
      flexGrow: 1,
      textAlign: "justify",
    },
    learnMore: {
      fontWeight: "bold",
      fontSize: "14px",
      cursor: "pointer",
      alignSelf: "flex-start", // Align to bottom
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Our Services</h1>

      {/* Tabs */}
      <div style={styles.tabs}>
        {Object.keys(data).map((tab) => (
          <div
            key={tab}
            style={styles.tab(activeTab === tab)}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Cards */}
      <div style={styles.cards}>
        {data[activeTab].map((item, index) => (
          <div key={index} style={styles.card(item.color, index)}>
            <div>
              <h2 style={styles.cardTitle}>{item.title}</h2>
              <p style={styles.cardText}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Inline keyframes */}
      <style>
        {`
          @keyframes waveIn {
            0% { transform: translateY(50px); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
          }
          
          @media (max-width: 768px) {
            .services-container {
              padding: 20px;
            }
            
            .services-heading {
              font-size: 28px;
            }
            
            .services-tabs {
              gap: 15px;
            }
            
            .services-cards {
              grid-template-columns: 1fr;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Services;
