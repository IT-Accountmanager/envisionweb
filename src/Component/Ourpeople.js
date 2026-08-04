




import React, { useState, useEffect } from "react";
import kiran from "./KIRANSIR.jpg";
import saranya from "./12_SARANYA.jpg";
import naresh from "./Nareshsir.jpg";
import kavitha from "./12_SARANYA.jpg";
import bhargavi from "./12_SARANYA.jpg";
import shiva from "./12_SARANYA.jpg";

const OurPeople = () => {
  const slides = [
    {
      quote:
        "At Envision, I learned how connecting people with technology drives real impact and innovation.",
      name: "Kiran Kumar",
      role: "Sales & Marketing Manager",
      img: kiran,
    },
    {
      quote:
        "Leading mechanical engineering projects at Envision has shown me the power of innovation in creating digital realities.",
      name: "Saranya Balaka",
      role: "Project Manager – Mechanical Engineering for Digital Twin",
      img: saranya,
    },
    {
      quote:
        "Working on AI products at Envision taught me how cutting-edge technology can shape the future.",
      name: "Naresh Bora",
      role: "Senior Engineer – AI Product Developer",
      img: naresh,
    },
    {
      quote:
        "Working on AI products at Envision taught me how cutting-edge technology can shape the future.",
      name: "Vikash Kumar Singh",
      role: "Senior Engineer – AI Product Developer",
      img: naresh,
    },
    {
      quote:
        "At Envision, I realized that people are the true engine of innovation and growth.",
      name: "Kavitha P",
      role: "HR Lead",
      img: kavitha,
    },
    {
      quote:
        "Envision showed me how strategic financial decisions can empower engineering breakthroughs.",
      name: "Bhargavi B",
      role: "Finance Lead",
      img: bhargavi,
    },
    {
      quote:
        "Keeping Envision’s systems running smoothly has made me appreciate the backbone of technology.",
      name: "Shiva Reddy",
      role: "System & Networking",
      img: shiva,
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const styles = {
    container: {
      width: "100%",
      backgroundColor: "rgba(2, 82, 97, 1)",
      padding: "40px 20px",
    },

    heading: {
      fontSize: "40px",
      fontWeight: "bold",
      color: "white",
      marginLeft: "14%",
    },

    subText: {
      color: "white",
      fontSize: "18px",
      maxWidth: "900px",
      marginLeft: "14%",
    },

    contentWrapper: {
      backgroundImage: "url('/image/OURPEOPLE.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      borderRadius: "10px",
      marginTop: "30px",
      maxWidth: "1200px",
      margin: "30px auto",
      overflow: "hidden", // 🔥 important
      padding: "20px",
      minHeight: "400px",
    },

    sliderTrack: {
      display: "flex",
      width: `${slides.length * 100}%`,
      transform: `translateX(-${current * (100 / slides.length)}%)`,
      transition: "transform 0.8s ease-in-out",
    },

    slide: {
      width: `${100 / slides.length}%`,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "20px",
      flexWrap: "wrap",
    },

    textSection: {
      flex: "1",
    },

    quote: {
      fontSize: "22px",
      color: "#3561a6",
      marginBottom: "15px",
    },

    name: {
      fontWeight: "bold",
      fontSize: "20px",
      color: "#002147",
    },

    role: {
      fontSize: "16px",
    },

    imgSection: {
      flex: "0 0 250px",
      display: "flex",
      justifyContent: "center",
    },

    img: {
      width: "320px",
      height:"320px",
      borderRadius: "10px 0px 10px 0px",
      objectFit: "cover",
    },
  };

  return (
    <div style={styles.container}>
      <p style={styles.heading}>
        Our <span style={{ color: "#FACC15" }}>People</span>
      </p>

      <p style={styles.subText}>
        Our success is built on the fact that every one of us is an Engineer at
        Heart. We’re here to make the world smarter and more sustainable.
      </p>

      <div style={styles.contentWrapper}>
        <div style={styles.sliderTrack}>
          {slides.map((item, index) => (
            <div key={index} style={styles.slide}>
              <div style={styles.textSection}>
                <p style={styles.quote}>" {item.quote} "</p>
                <p style={styles.name}>{item.name}</p>
                <p style={styles.role}>{item.role}</p>
              </div>

              <div style={styles.imgSection}>
                <img src={item.img} alt={item.name} style={styles.img} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurPeople;

