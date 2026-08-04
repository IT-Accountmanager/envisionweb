// // CustomCursor.jsx
// import React, { useEffect, useState } from "react";

// const CustomCursor = () => {
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [hover, setHover] = useState(false);
//   const [click, setClick] = useState(false);

//   useEffect(() => {
//     const moveCursor = (e) => {
//       setPosition({ x: e.clientX, y: e.clientY });
//     };

//     const handleMouseDown = () => setClick(true);
//     const handleMouseUp = () => setClick(false);

//     const addHover = () => setHover(true);
//     const removeHover = () => setHover(false);

//     // Event listeners
//     document.addEventListener("mousemove", moveCursor);
//     document.addEventListener("mousedown", handleMouseDown);
//     document.addEventListener("mouseup", handleMouseUp);

//     // Hover on buttons/links
//     const hoverElements = document.querySelectorAll("button, a");
//     hoverElements.forEach((el) => {
//       el.addEventListener("mouseenter", addHover);
//       el.addEventListener("mouseleave", removeHover);
//     });

//     // Cleanup
//     return () => {
//       document.removeEventListener("mousemove", moveCursor);
//       document.removeEventListener("mousedown", handleMouseDown);
//       document.removeEventListener("mouseup", handleMouseUp);
//       hoverElements.forEach((el) => {
//         el.removeEventListener("mouseenter", addHover);
//         el.removeEventListener("mouseleave", removeHover);
//       });
//     };
//   }, []);

//   // Inline style object
//   const cursorStyle = {
//     width: hover ? "40px" : "20px",
//     height: hover ? "40px" : "20px",
//     borderRadius: "50%",
//     position: "fixed",
//     top: `${position.y}px`,
//     left: `${position.x}px`,
//     pointerEvents: "none",
//     background: hover
//       ? "rgba(0, 180, 255, 0.4)"
//       : "rgba(0, 180, 255, 0.8)",
//     transform: click ? "translate(-50%, -50%) scale(0.7)" : "translate(-50%, -50%)",
//     transition: "transform 0.15s ease-out, width 0.2s ease, height 0.2s ease, background 0.2s ease",
//     zIndex: 9999,
//   };

//   // Hide default cursor for the whole page
//   useEffect(() => {
//     document.body.style.cursor = "none";
//     return () => {
//       document.body.style.cursor = "default";
//     };
//   }, []);

//   return <div style={cursorStyle}></div>;
// };

// export default CustomCursor;




import React, { useEffect, useState } from "react";

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [click, setClick] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Spawn particles
      const newParticles = [];
      for (let i = 0; i < 5; i++) {
        newParticles.push({
          id: Date.now() + Math.random(),
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 8 + 2,
          speedX: Math.random() * 4 - 2,
          speedY: Math.random() * 4 - 2,
          life: 20 + Math.random() * 10,
        });
      }
      setParticles((prev) => [...prev, ...newParticles]);
    };

    const handleMouseDown = () => setClick(true);
    const handleMouseUp = () => setClick(false);

    document.addEventListener("mousemove", moveCursor);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    // Hide default cursor
    document.body.style.cursor = "none";

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "default";
    };
  }, []);

  // Animate particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.speedX,
            y: p.y + p.speedY,
            life: p.life - 1,
          }))
          .filter((p) => p.life > 0)
      );
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Main cursor */}
      <div
  style={{
    width: "25px",
    height: "25px",
    borderRadius: "50%",
    position: "fixed",
    top: position.y,
    left: position.x,
    transform: "translate(-50%, -50%)",
    background: "rgba(11, 189, 180, 0.9)",
    pointerEvents: "none",
    zIndex: 9999,
  }}
></div>


      {/* Particle bubbles */}
      {particles.map((p) => (
  <div
    key={p.id}
    style={{
      position: "fixed",
      top: p.y,
      left: p.x,
      width: `${p.size}px`,
      height: `${p.size}px`,
      borderRadius: "50%",
      pointerEvents: "none",
     background: `rgba(0,0,0,${Math.max(p.life / 30, 0.25)})`,

      transform: "translate(-50%, -50%)",
      zIndex: 9998,
    }}
  ></div>
))}

    </>
  );
};

export default CustomCursor;

