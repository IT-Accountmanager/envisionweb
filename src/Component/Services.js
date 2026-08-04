import React, { useEffect, useState, useRef } from "react";

// Counter box component with animation and shadow
const CounterBox = ({ target, label, isVisible }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 10);
      const interval = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(interval);
        } else {
          setCount(Math.ceil(start));
        }
      }, 10);
      return () => clearInterval(interval);
    }
  }, [target, isVisible]);

  const boxStyle = {
    flex: 1,
    textAlign: "center",
    padding: "20px",
    minWidth: "150px",
    backgroundColor: "#facc15",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    transform: isVisible ? "translateY(0)" : "translateY(-50px)",
    opacity: isVisible ? 1 : 0,
    transition: "transform 0.8s ease-out, opacity 0.8s ease-out",
  };

  const numberStyle = {
    fontSize: "2.5rem",
    fontWeight: "bold",
    color: "#111",
  };

  const labelStyle = {
    marginTop: "8px",
    fontSize: "1rem",
    color: "#444",
  };

  return (
    <div style={boxStyle}>
      <div style={numberStyle}>{count}+</div>
      <div style={labelStyle}>{label}</div>
    </div>
  );
};

export default function StatsCounter() {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  const containerStyle = {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    padding: "40px 20px",
    margin: "40px auto",
    width: "100%",
    maxWidth: "1200px",
    backgroundColor: "#025261",
    borderRadius: "12px",
  };
  const dividerStyle = {
    width: "1px",
    height: "60px",
    backgroundColor: "#025261",
    display: "block",
    transform: isVisible ? "translateY(0)" : "translateY(-50px)",
    opacity: isVisible ? 1 : 0,
    transition: "transform 0.8s ease-out, opacity 0.8s ease-out",
  };

  const isMobile = window.innerWidth < 768;

  return (
    <div style={containerStyle} ref={containerRef}>
      <CounterBox
        target={138}
        label="Years of Cumulative Experience"
        isVisible={isVisible}
      />
      {!isMobile && <div style={dividerStyle} />}
      <CounterBox
        target={1000}
        label="Satisfied Students"
        isVisible={isVisible}
      />
      {!isMobile && <div style={dividerStyle} />}
      <CounterBox target={100} label="Recorded Lessons" isVisible={isVisible} />
      {!isMobile && <div style={dividerStyle} />}
      <CounterBox target={45} label="Weekly New Users" isVisible={isVisible} />
    </div>
  );
}

 