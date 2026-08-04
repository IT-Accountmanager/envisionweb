


import React, { useState, useEffect } from "react";

// ===== IMAGE IMPORTS =====
import kiran from "./KIRANSIR.jpg";
import saranya from "./12_SARANYA.jpg";
import naresh from "./Nareshsir.jpg";
import kavitha from "./12_SARANYA.jpg";
import bhargavi from "./12_SARANYA.jpg";
import shiva from "./12_SARANYA.jpg";

const Testimonials = () => {
  const testimonials = [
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
      name: "Naresh Bojja",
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
        "Keeping Envision's systems running smoothly has made me appreciate the backbone of technology.",
      name: "Shiva Reddy",
      role: "System & Networking",
      img: shiva,
    },
  ];

  const [current, setCurrent] = useState(0);
  const [animation, setAnimation] = useState("slide-in");

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimation("slide-out");
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
        setAnimation("slide-in");
      }, 500);
    }, 4500);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div style={{ width: "100%", backgroundColor: "#025261", padding: "60px 20px", position: "relative", overflow: "hidden" }}>
      
      {/* ===== BACKGROUND PATTERN ===== */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `radial-gradient(circle at 25px 25px, rgba(255,255,255,0.1) 2%, transparent 2%),
                         radial-gradient(circle at 75px 75px, rgba(255,255,255,0.1) 2%, transparent 2%)`,
        backgroundSize: "100px 100px",
        opacity: 0.4,
        pointerEvents: "none"
      }} />
      
      {/* ===== INTERNAL CSS ===== */}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(-100%); opacity: 0; }
        }

        .slide-in {
          animation: slideIn 0.6s ease forwards;
        }

        .slide-out {
          animation: slideOut 0.6s ease forwards;
        }

        /* ===== DESKTOP ===== */
        @media (min-width: 1025px) {
          .testimonial-content {
            flex-direction: row;
          }
          
          .image-box {
            width: 220px;
            height: 220px;
          }
          
          .testimonial-text {
            font-size: 22px;
          }
        }

        /* ===== TABLET ===== */
        @media (max-width: 1024px) and (min-width: 769px) {
          .testimonial-content {
            flex-direction: row;
            gap: 30px;
          }
          
          .image-box {
            width: 200px;
            height: 200px;
          }
          
          .testimonial-text {
            font-size: 20px;
          }
        }

        /* ===== MOBILE ===== */
        @media (max-width: 768px) {
          .testimonial-content {
            flex-direction: column;
            text-align: center;
            gap: 30px;
          }

          .testimonial-text {
            font-size: 18px;
            line-height: 1.5;
          }

          .image-box {
            width: 180px;
            height: 180px;
            margin: 0 auto;
            order: -1;
          }
          
          .quote-container {
            padding-top: 0;
          }
        }

        /* ===== SMALL MOBILE ===== */
        @media (max-width: 480px) {
          .testimonial-text {
            font-size: 16px;
          }

          .image-box {
            width: 150px;
            height: 150px;
          }
          
          .testimonial-card {
            padding: 30px 20px;
            min-height: 320px;
          }
        }

        /* ===== EXTRA SMALL MOBILE ===== */
        @media (max-width: 360px) {
          .testimonial-text {
            font-size: 15px;
          }
          
          .image-box {
            width: 130px;
            height: 130px;
          }
        }
      `}</style>

      {/* ===== HEADING ===== */}
      <h2 style={{ 
        textAlign: "center", 
        fontSize: "36px", 
        fontWeight: "bold",
        position: "relative",
        zIndex: 1,
        marginBottom: "40px" 
      }}>
        <span style={{ color: "#fff" }}>Our </span>
        <span style={{ color: "#FACC15" }}>People</span>
      </h2>

      {/* ===== CARD ===== */}
      <div style={{ 
        maxWidth: "1100px", 
        margin: "0 auto", 
        position: "relative",
        zIndex: 1
      }}>
        <div
          className="testimonial-card"
          style={{
            background: "#fff",
            borderRadius: "14px",
            padding: "40px",
            minHeight: "380px",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            backgroundImage: `
              linear-gradient(45deg, #f8f9fa 25%, transparent 25%),
              linear-gradient(-45deg, #f8f9fa 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, #f8f9fa 75%),
              linear-gradient(-45deg, transparent 75%, #f8f9fa 75%)
            `,
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px"
          }}
        >
          <div
            key={current}
            className={animation}
            style={{
              position: "absolute",
              inset: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "30px",
            }}
          >
            {/* ===== CONTENT WRAPPER ===== */}
            <div className="testimonial-content" style={{
              display: "flex",
              width: "100%",
              height: "100%",
              alignItems: "center",
              justifyContent: "space-between"
            }}>
              
              {/* ===== TEXT SECTION ===== */}
              <div className="quote-container" style={{ flex: 1 }}>
                <p
                  className="testimonial-text"
                  style={{
                    lineHeight: "1.6",
                    color: "#025261",
                    fontStyle: "italic",
                    marginBottom: "20px"
                  }}
                >
                  ❝ {testimonials[current].quote} ❞
                </p>

                <div style={{ 
                  fontWeight: "bold",
                  color: "#025261",
                  fontSize: "18px",
                  marginTop: "15px"
                }}>
                  {testimonials[current].name}
                </div>

                <div style={{ 
                  color: "#666", 
                  marginTop: "5px",
                  fontSize: "15px"
                }}>
                  {testimonials[current].role}
                </div>
              </div>

              {/* ===== IMAGE SECTION ===== */}
              <div
                className="image-box"
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  border: "4px solid #025261",
                  boxShadow: "0 5px 15px rgba(2, 82, 97, 0.2)",
                  flexShrink: 0,
                }}
              >
                <img
                  src={testimonials[current].img}
                  alt={testimonials[current].name}
                  style={{ 
                    width: "100%", 
                    height: "100%", 
                    objectFit: "cover",
                    display: "block"
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* ===== DOTS INDICATOR ===== */}
        {/* <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginTop: "30px",
          position: "relative",
          zIndex: 1
        }}>
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setAnimation("slide-out");
                setTimeout(() => {
                  setCurrent(index);
                  setAnimation("slide-in");
                }, 500);
              }}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                border: "none",
                backgroundColor: current === index ? "#FACC15" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0
              }}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div> */}
      </div>
    </div>
  );
};

export default Testimonials;
