// import React from "react";

// const GetInTouch = () => {
//   return (
//     <>
//       {/* Contact Section */}
//       <div style={{ textAlign: "center", marginBottom: "10px" }}>
//         <h2 style={{
//           fontSize: "48px",
//           fontWeight: "700",
//           fontFamily: "Lato, sans-serif",
//           textAlign: "center"
//         }}>
//           <span style={{ color: "black" }}>Get In</span>
//           <span style={{ color: "rgb(101 235 172)", marginLeft: "5px" }}>Touch</span>
//         </h2>
//         <div style={{
//           width: "100px",
//           height: "3px",
//           backgroundColor: "rgb(0, 0, 0)",
//           margin: "0px auto",
//           marginTop:"-34px"
//         }}></div>
//       </div>

//       <div style={styles.container}>
//         {/* Left Section - Contact Info */}
//         <div style={styles.leftSection}>


//           <div style={styles.infoBox}>
//             <div>
//               <h4 style={styles.infoTitle}>Call Now</h4>
//               <p style={styles.infoText}>+91 9676222231</p>
//             </div>
//           </div>

//           <div style={styles.infoBox}>
//             <div>
//               <h4 style={styles.infoTitle}>E-mail Address</h4>
//               <p style={styles.infoText}>
//                 sandeep@srishivatravels.com <br />
//                 jai@srishivatravels.com
//               </p>
//             </div>
//           </div>

//           <div style={styles.infoBox}>
//             <div>
//               <h4 style={styles.infoTitle}>Address</h4>
//               <p style={styles.infoText}>
//                 SRI SHIVA TRAVELS
//                 Plot No.81 MIG IV Phase, APHB Colony Serilingamplly,
//                 KV Rangareddy Gachibowli, Hyderabad - 500 032, T.G. Office No. 0404971039
//               </p>
//               <p style={{ fontWeight: "", color: "black", textAlign: 'left' }}>
//                 Sandeep: 9676222231 <br /> Jai MK: 9642944442
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Right Section - Contact Form */}
//         <div style={styles.rightSection}>
//           <form style={styles.form}>
//             <div style={styles.row}>
//               <input type="text" placeholder="Name" style={styles.input} />
//               <input type="email" placeholder="E-Mail" style={styles.input} />
//             </div>

//             <div style={styles.row}>
//               <input type="text" placeholder="Phone Number" style={styles.input} />
//               <input type="text" placeholder="Subject" style={styles.input} />
//             </div>

//             <textarea placeholder="Your Message Here" style={styles.textarea}></textarea>

//             <button style={styles.button}>SUBMIT NOW ➜</button>
//           </form>
//         </div>
//       </div>

//       {/* Full-Screen Map Section */}
//       <div style={styles.mapContainer}>
//         {/* <iframe
//           title="Location Map"
//           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7610.7433924449315!2d78.38240638937562!3d17.489761383659552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918dab342375%3A0x180a04af0c47f594!2sManjeera%20Trinity%20Corporate!5e0!3m2!1sen!2sin!4v1723212055136!5m2!1sen!2sin"
//           style={styles.map}
//           allowFullScreen
//           loading="lazy"
//         ></iframe> */}
//       </div>
//     </>
//   );
// };


// // Internal CSS Styles
// const styles = {
//   container: {
//     display: "flex",
//     flexWrap: "wrap",
//     justifyContent: "center",
//     alignItems: "stretch",
//     padding: "40px 20px",
//     gap: "20px",
//     maxWidth: "1100px",
//     margin: "0 auto",
//     marginTop: '-35px',
//   },
//   leftSection: {
//     flex: "1",
//     minWidth: "300px",
//     backgroundColor: "rgb(101 235 172)",
//     padding: "30px",
//     borderRadius: "10px",
//     color: "white",
//   },
//   rightSection: {
//     flex: "1.5",
//     minWidth: "300px",
//     backgroundColor: "#333",
//     padding: "30px",
//     borderRadius: "10px",
//     color: "white",
//   },
//   heading: {
//     fontSize: "24px",
//     fontWeight: "bold",
//     marginBottom: "20px",
//     textAlign: "center",
//     fontFamily: "Roboto, sans-serif",
//     marginTop: '20px',
//   },
//   infoBox: {
//     display: "flex",
//     alignItems: "center",
//     gap: "10px",
//     marginBottom: "15px",
//   },
//   infoTitle: {
//     fontSize: "18px",
//     fontWeight: "bold",
//     textAlign: "left",
//     fontFamily: "Roboto, sans-serif",
//   },
//   infoText: {
//     fontSize: "14px",
//     margin: "0",
//     textAlign: "left",
//     color: "black",
//   },
//   form: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "15px",
//   },
//   row: {
//     display: "flex",
//     flexDirection: "column", // Ensures responsiveness
//     gap: "10px",
//   },
//   input: {
//     width: "100%", // Full width for responsiveness
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "none",
//     outline: "none",
//   },
//   textarea: {
//     width: "100%",
//     height: "100px",
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "none",
//     outline: "none",
//   },
//   button: {
//     padding: "12px",
//     fontSize: "16px",
//     backgroundColor: "rgb(101 235 172)",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     color: "black",
//     fontWeight: "bold",
//     width: "166px",
//     textAlign: "center"
//   },
//   mapContainer: {
//     width: "100vw",
//     height: "60vh",
//     marginTop: "20px",
//     borderTop: "15px solid rgb(101 235 172)", // Thick yellow top border
//   },

//   map: {
//     width: "100%",
//     height: "100%",
//     border: "none",
//   },
// };

// // Export the component
// export default GetInTouch;


// import React from "react";

// const GetInTouch = () => {
//   return (
//     <section id="contact" style={{ paddingTop: "100px", marginTop: "-80px" }}>
//     <>

//       {/* Contact Section */}
//       <div style={{ textAlign: "center", marginBottom: "25px",marginTop:"-11px" }}>
//         <h2
//           style={{
//             fontSize: "48px",
//             fontWeight: "bold",
//             fontFamily: "Lato, sans-serif",
//             textAlign: "center",
//           }}
//         >
//           <span style={{ color: "rgb(41 9 70)" }}>Get In</span>
//           <span style={{ color: "rgb(255 190 100)", marginLeft: "5px" }}>
//             Touch
//           </span>
//         </h2>
//         <div

//         ></div>
//       </div>

//       <div style={styles.container}>
//         {/* Left Section - Contact Info */}
//         <div className="contact-box" style={styles.leftSection}>
//           {/* Updated Contact Info */}
//           <div style={styles.infoBox}>
//             <div style={styles.infoContent}>
//               <h4 style={styles.infoTitle}>MAAMAA'S HOUSE - Kukatpally</h4>
//               <p style={styles.infoTexts}>
//               Flat No. 114,  MAAMAA`S HOUSE  beside Manjeera Trinity Corporate, JNTU -3, Kukatpally, Hyderabad, Telangana 500072 
//               </p>
//             </div>
//           </div>


//         </div>


//         <div style={styles.rightSection}>
//           <form style={styles.form}>
//             <div style={styles.row}>
//               <input type="text" placeholder="Name" style={styles.input} />
//               <input type="email" placeholder="E-Mail" style={styles.input} />
//             </div>

//             <div style={styles.row}>
//               <input
//                 type="text"
//                 placeholder="Phone Number"
//                 style={styles.input}
//               />
//               <input type="text" placeholder="Subject" style={styles.input} />
//             </div>

//             <textarea
//               placeholder="Your Message Here"
//               style={styles.textarea}
//             ></textarea>

//             <button style={styles.button}>SUBMIT NOW ➜</button>
//           </form>
//         </div>
//       </div>

//       {/* Full-Screen Map Section */}
//       <div style={styles.mapContainer}>
//         <iframe
//           title="Location Map"
//           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7610.7433924449315!2d78.38240638937562!3d17.489761383659552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918dab342375%3A0x180a04af0c47f594!2sManjeera%20Trinity%20Corporate!5e0!3m2!1sen!2sin!4v1723212055136!5m2!1sen!2sin"
//           style={styles.map}
//           allowFullScreen
//           loading="lazy"
//         ></iframe>
//       </div>
//     </>
//     </section>
//   );
// };

// // Internal CSS Styles
// const styles = {
//   container: {
//     display: "flex",
//     flexWrap: "wrap",
//     justifyContent: "center",
//     alignItems: "stretch",
//     padding: "40px 20px",
//     gap: "20px",
//     maxWidth: "1100px",
//     margin: "0 auto",
//     marginTop: "-35px",
//   },
//   leftSection: {
//     flex: "1",
//     minWidth: "300px",
//     background: "linear-gradient(135deg, black, #421c4d, #361950)",
//     padding: "30px",
//     borderRadius: "10px",
//     color: "black",
//     height:'197px'
//   },
//   rightSection: {
//     flex: "1.5",
//     minWidth: "300px",
//     backgroundColor: "#333",
//     padding: "30px",
//     borderRadius: "10px",
//     color: "white",
//   },
//   heading: {
//     fontSize: "24px",
//     fontWeight: "bold",
//     marginBottom: "20px",
//     textAlign: "center",
//     fontFamily: "Roboto, sans-serif",
//     marginTop: "20px",
//   },
//   infoBox: {
//     display: "flex",
//     alignItems: "center",
//     gap: "10px",
//     marginBottom: "15px",
//     backgroundColor: "#fff", // Light box inside the left section
//     padding: "10px",
//     borderRadius: "8px",
//     boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)", // Subtle shadow
//   },
//   infoContent: {
//     textAlign: "left", // Left align the text inside the box
//   },
//   infoTitle: {
//     fontSize: "18px",
//     fontWeight: "bold",
//     fontFamily: "Roboto, sans-serif",
//   },
//   infoTexts: {
//     fontSize: "14px",
//     margin: "0",
//     fontFamily: "Roboto, sans-serif",
//     textAlign:'left'
//   },
//   form: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "15px",
//   },
//   row: {
//     display: "flex",
//     flexDirection: "column", // Ensures responsiveness
//     gap: "10px",
//   },
//   input: {
//     width: "100%", // Full width for responsiveness
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "none",
//     outline: "none",
//   },
//   textarea: {
//     width: "100%",
//     height: "100px",
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "none",
//     outline: "none",
//   },
//   button: {
//     padding: "12px",
//     fontSize: "16px",
//     background: "linear-gradient(135deg, black, #421c4d, #361950)",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     color: "white",
//     fontWeight: "bold",
//     width: "166px",
//     textAlign: "center",
//   },
//   mapContainer: {
//     width: "100vw",
//     height: "60vh",
//     marginTop: "20px",
//     borderTop: "15px solid rgb(101 235 172)", // Thick yellow top border
//   },

//   map: {
//     width: "100%",
//     height: "100%",
//     border: "none",
//   },
// };

// // Export the component
// export default GetInTouch;




// import React from "react";
// import contactImage from "../img/aaaservices/contact1.png"; // adjust the path as needed

// const GetInTouch = () => {
//   return (
//     <section id="contact" style={{ paddingTop: "100px", marginTop: "-80px" }}>
//       <>
//         {/* Contact Section */}
//         <div
//           style={{
//             textAlign: "center",
//             marginBottom: "25px",
//             marginTop: "-11px",
//           }}
//         >
//           <h2
//             style={{
//               fontSize: "48px",
//               fontWeight: "bold",
//               fontFamily: "Lato, sans-serif",
//               textAlign: "center",
//             }}
//           >
//             <span style={{ color: "rgb(41 9 70)" }}>Get In</span>
//             <span style={{ color: "rgb(255 190 100)", marginLeft: "5px" }}>
//               Touch
//             </span>
//           </h2>
//         </div>

//         <div style={styles.container}>
//           {/* Left Section - Image */}
//           <div className="contact-box" style={styles.leftSection}>
//   <img
//     src={contactImage}
//     alt="Contact"
//     style={styles.image}
//   />
// </div>


//           {/* Right Section - Contact Form */}
//           <div style={styles.rightSection}>
//             <form style={styles.form}>
//               <div style={styles.row}>
//                 <input type="text" placeholder="Name" style={styles.input} />
//                 <input type="email" placeholder="E-Mail" style={styles.input} />
//               </div>

//               <div style={styles.row}>
//                 <input
//                   type="text"
//                   placeholder="Phone Number"
//                   style={styles.input}
//                 />
//                 <input type="text" placeholder="Subject" style={styles.input} />
//               </div>

//               <textarea
//                 placeholder="Your Message Here"
//                 style={styles.textarea}
//               ></textarea>

//               <button style={styles.button}>SUBMIT NOW ➜</button>
//             </form>
//           </div>
//         </div>

//         {/* Full-Screen Map Section */}
//         <div style={styles.mapContainer}>
//           <iframe
//             title="Location Map"
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7610.7433924449315!2d78.38240638937562!3d17.489761383659552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918dab342375%3A0x180a04af0c47f594!2sManjeera%20Trinity%20Corporate!5e0!3m2!1sen!2sin!4v1723212055136!5m2!1sen!2sin"
//             style={styles.map}
//             allowFullScreen
//             loading="lazy"
//           ></iframe>
//         </div>
//       </>
//     </section>
//   );
// };

// const styles = {
//   container: {
//     display: "flex",
//     flexWrap: "wrap",
//     justifyContent: "center",
//     alignItems: "stretch",
//     padding: "40px 20px",
//     gap: "20px",
//     maxWidth: "1100px",
//     margin: "0 auto",
//     marginTop: "-35px",
//   },
//   leftSection: {
//     flex: "1",
//     maxWidth: "500px",
//     borderRadius: "10px",
//     overflow: "hidden",
//     maxHeight: "100%",
//   },
//   image: {
//     width: "100%",
//     height: "100%",
//     objectFit: "cover",
//     display: "block",
//   },
//   rightSection: {
//     flex: "1.5",
//     minWidth: "300px",
//     backgroundColor: "#333",
//     padding: "30px",
//     borderRadius: "10px",
//     color: "white",
//   },
//   form: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "15px",
//   },
//   row: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "10px",
//   },
//   input: {
//     width: "100%",
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "none",
//     outline: "none",
//   },
//   textarea: {
//     width: "100%",
//     height: "100px",
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "none",
//     outline: "none",
//   },
//   button: {
//     padding: "12px",
//     fontSize: "16px",
//     background: "linear-gradient(135deg, black, #421c4d, #361950)",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     color: "white",
//     fontWeight: "bold",
//     width: "166px",
//     textAlign: "center",
//   },
//   mapContainer: {
//     width: "100vw",
//     height: "60vh",
//     marginTop: "20px",
//     borderTop: "15px solid rgb(68 29 94)",
//   },
//   map: {
//     width: "100%",
//     height: "100%",
//     border: "none",
//   },
// };

// export default GetInTouch;




// import React, { useEffect, useState } from "react";
// import contactImage from "../img/aaaservices/contact1.png";

// const GetInTouch = () => {
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth < 768);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   return (
//     <section id="contact" style={{ paddingTop: "100px", marginTop: "-80px" }}>
//       <div style={{ textAlign: "center", marginBottom: "25px", marginTop: "-11px" }}>
//         <h2
//           style={{
//             fontSize: "48px",
//             fontWeight: "bold",
//             fontFamily: "Lato, sans-serif",
//             textAlign: "center",
//           }}
//         >
//           <span style={{ color: "rgb(41 9 70)" }}>Get In</span>
//           <span style={{ color: "rgb(255 190 100)", marginLeft: "5px" }}>Touch</span>
//         </h2>
//       </div>

//       <div
//         style={{
//           ...styles.container,
//           flexDirection: isMobile ? "column" : "row",
//           alignItems: isMobile ? "center" : "stretch",
//         }}
//       >
//         {/* Left Section - Image */}
//         <div className="contact-box" style={{ ...styles.leftSection, width: isMobile ? "100%" : "auto" }}>
//           <img src={contactImage} alt="Contact" style={styles.image} />
//         </div>

//         {/* Right Section - Contact Form */}
//         <div style={{ ...styles.rightSection, width: isMobile ? "100%" : "auto" }}>
//           <form style={styles.form}>
//             <div
//               style={{
//                 ...styles.row,
//                 flexDirection: isMobile ? "column" : "row",
//               }}
//             >
//               <input type="text" placeholder="Name" style={styles.input} />
//               <input type="email" placeholder="E-Mail" style={styles.input} />
//             </div>

//             <div
//               style={{
//                 ...styles.row,
//                 flexDirection: isMobile ? "column" : "row",
//               }}
//             >
//               <input type="text" placeholder="Phone Number" style={styles.input} />
//               <input type="text" placeholder="Subject" style={styles.input} />
//             </div>

//             <textarea placeholder="Your Message Here" style={styles.textarea}></textarea>

//             <button style={styles.button}>SUBMIT NOW ➜</button>
//           </form>
//         </div>
//       </div>

//       {/* Full-Screen Map Section */}
//       <div style={styles.mapContainer}>
//         <iframe
//           title="Location Map"
//           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7610.7433924449315!2d78.38240638937562!3d17.489761383659552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918dab342375%3A0x180a04af0c47f594!2sManjeera%20Trinity%20Corporate!5e0!3m2!1sen!2sin!4v1723212055136!5m2!1sen!2sin"
//           style={styles.map}
//           allowFullScreen
//           loading="lazy"
//         ></iframe>
//       </div>
//     </section>
//   );
// };

// const styles = {
//   container: {
//     display: "flex",
//     flexWrap: "wrap",
//     justifyContent: "center",
//     padding: "40px 20px",
//     gap: "20px",
//     maxWidth: "1100px",
//     margin: "0 auto",
//     marginTop: "-35px",
//   },
//   leftSection: {
//     flex: "1",
//     maxWidth: "500px",
//     borderRadius: "10px",
//     overflow: "hidden",
//   },
//   image: {
//     width: "100%",
//     height: "100%",
//     objectFit: "cover",
//     display: "block",
//   },
//   rightSection: {
//     flex: "1.5",
//     minWidth: "300px",
//     backgroundColor: "#333",
//     padding: "30px",
//     borderRadius: "10px",
//     color: "white",
//   },
//   form: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "15px",
//   },
//   row: {
//     display: "flex",
//     gap: "10px",
//   },
//   input: {
//     flex: 1,
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "none",
//     outline: "none",
//   },
//   textarea: {
//     width: "100%",
//     height: "164px",
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "none",
//     outline: "none",
//   },
//   button: {
//     padding: "12px",
//     fontSize: "16px",
//     background: "linear-gradient(135deg, black, #421c4d, #361950)",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     color: "white",
//     fontWeight: "bold",
//     width: "166px",
//     textAlign: "center",
//   },
//   mapContainer: {
//     width: "100vw",
//     height: "60vh",
//     marginTop: "20px",
//     borderTop: "15px solid rgb(68 29 94)",
//   },
//   map: {
//     width: "100%",
//     height: "100%",
//     border: "none",
//   },
// };

// export default GetInTouch;






// import React from "react";

// const ContactMapForm = () => {

//   const styles = {
//     rightSection: {
//       flex: "1.5",
//       minWidth: "585px",
//       backgroundColor: "#333",
//       padding: "30px",
//       borderRadius: "10px",
//       color: "white",
//       height: "100%",  // Ensure full height for the form
//     },
//     form: {
//       display: "flex",
//       flexDirection: "column",
//       gap: "15px",
//     },
//     row: {
//       display: "flex",
//       gap: "10px",
//     },
//     input: {
//       flex: 1,
//       padding: "10px",
//       fontSize: "14px",
//       borderRadius: "5px",
//       border: "none",
//       outline: "none",
//     },
//     textarea: {
//       width: "100%",
//       height: "164px",
//       padding: "10px",
//       fontSize: "14px",
//       borderRadius: "5px",
//       border: "none",
//       outline: "none",
//     },
//     button: {
//       padding: "12px",
//       fontSize: "16px",
//       background: "linear-gradient(135deg, black, #421c4d, #361950)",
//       border: "none",
//       borderRadius: "5px",
//       cursor: "pointer",
//       color: "white",
//       fontWeight: "bold",
//       width: "166px",
//       textAlign: "center",
//     },
//     mapContainer: {
//       width: "100%", // Ensure map container takes full width of available space
//       height: "377px", // Set a fixed height for the map
//       borderRadius: "10px",
//       boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",

//     },
//   };

//   return (
//     <div>
//       <div style={{ textAlign: "center", marginBottom: "25px", marginTop: "-11px" }}>
//         <h2
//           style={{
//             fontSize: "48px",
//             fontWeight: "bold",
//             fontFamily: "Lato, sans-serif",
//             textAlign: "center",
//             marginTop:'25px',
//           }}
//         >
//           <span style={{ color: "rgb(41 9 70)" }}>Get In</span>
//           <span style={{ color: "rgb(255 190 100)", marginLeft: "5px" }}>Touch</span>
//         </h2>
//       </div>

//       <div className="contact-map-form">
//         <div className="map-container" style={styles.mapContainer}>
//           <iframe
//             className="google-map"
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7610.7433924449315!2d78.38240638937562!3d17.489761383659552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918dab342375%3A0x180a04af0c47f594!2sManjeera%20Trinity%20Corporate!5e0!3m2!1sen!2sin!4v1723212055136!5m2!1sen!2sin"
//             allowFullScreen=""
//             loading="lazy"
//             style={{ width: "100%", height: "100%" }}
//           ></iframe>
//         </div>

//         <div style={styles.rightSection}>
//           <form style={styles.form}>
//             <div style={styles.row}>
//               <input type="text" placeholder="Name" style={styles.input} />
//               <input type="email" placeholder="E-Mail" style={styles.input} />
//             </div>

//             <div style={styles.row}>
//               <input
//                 type="text"
//                 placeholder="Phone Number"
//                 style={styles.input}
//               />
//               <input type="text" placeholder="Subject" style={styles.input} />
//             </div>

//             <textarea
//               placeholder="Your Message Here"
//               style={styles.textarea}
//             ></textarea>

//             <button style={styles.button}>SUBMIT NOW ➜</button>
//           </form>
//         </div>
//       </div>

//       <style jsx>{`
//         .contact-map-form {
//           display: flex;
//           flex-direction: column;
//           gap: 20px;
//           padding: 20px;
//           margin-top:-40px;

//         }

//         @media (min-width: 768px) {
//           .contact-map-form {
//             flex-direction: row;
//             justify-content: space-between;
//           }
//         }

//         @media (max-width: 767px) {
//           .google-map {
//             height: 200px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ContactMapForm;



// import React from "react";

// const ContactMapForm = () => {
//   const styles = {
//     rightSection: {
//       flex: "1.5",
//       // backgroundColor: "white",
//       padding: "30px",
//       borderRadius: "10px",
//       color: "white",
//       height: "100%",
//       // width:'312px'
//     },
//     form: {
//       display: "flex",
//       flexDirection: "column",
//       gap: "15px",
//     },
//     row: {
//       display: "flex",
//       gap: "10px",
//       flexWrap: "wrap",
//     },
//     input: {
//       flex: 1,
//       padding: "10px",
//       fontSize: "14px",
//       borderRadius: "5px",
//       border: "none",
//       outline: "none",
//       minWidth: "100px",
//       backgroundColor:'white',
//       color:'white',
//     },
//     textarea: {
//       width: "100%",
//       height: "164px",
//       padding: "10px",
//       fontSize: "14px",
//       borderRadius: "5px",
//       border: "none",
//       outline: "none",
//       backgroundColor:'white',
//     },
//     button: {
//       padding: "12px",
//       fontSize: "16px",
//       background: "rgb(255 190 100)",
//       border: "none",
//       borderRadius: "5px",
//       cursor: "pointer",
//       color: "white",
//       fontWeight: "bold",
//       width: "166px",
//       textAlign: "center",
//       alignSelf: "center",
//     },
//     mapContainer: {
//       width: "100%",
//       height: "377px",
//       borderRadius: "10px",
//       boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
//     },
//     inputFieldplaceholder: {
//       color: 'white',
//        /* for full visibility */
//     },
//     text: {
//       color:'white'
//     }
//   };

//   return (
//     <section id="contact" style={{ paddingTop: "100px", marginTop: "32px",backgroundColor:'#3b184e' }}>
//     <div>
//       <div
//         style={{
//           textAlign: "center",
//           marginBottom: "25px",
//           marginTop: "-120px",
//         }}
//       >
//         <h2
//           style={{
//             fontSize: "54px",
//             fontWeight: "bold",
//             fontFamily: "Lato, sans-serif",
//             textAlign: "center",
//             marginTop: "25px",
//           }}
//         >
//           <span style={{ color: "white" }}>Get In</span>
//           <span style={{ color: "rgb(255 190 100)", marginLeft: "5px" }}>
//             Touch
//           </span>
//         </h2>
//       </div>

//       <div className="contact-map-form">
//         <div className="map-container" style={styles.mapContainer}>
//           <iframe
//             className="google-map"
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7610.7433924449315!2d78.38240638937562!3d17.489761383659552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918dab342375%3A0x180a04af0c47f594!2sManjeera%20Trinity%20Corporate!5e0!3m2!1sen!2sin!4v1723212055136!5m2!1sen!2sin"
//             allowFullScreen=""
//             loading="lazy"
//             style={{ width: "100%", height: "100%", border: "none" }}
//           ></iframe>
//         </div>

//         <div className="form-section" style={styles.rightSection}>
//         <form style={styles.form}>
//   <div style={styles.row}>
//     <input
//       type="text"
//       placeholder="Name"
//       style={{
//         ...styles.input,
//         color: 'black',


//       }}
//     />
//     <input
//       type="email"
//       placeholder="E-Mail"
//       style={{
//         ...styles.input,
//         color: 'black',


//       }}
//     />
//   </div>
//   <div style={styles.row}>
//     <input
//       type="text"
//       placeholder="Phone Number"
//       style={{
//         ...styles.input,
//         color: 'black',


//       }}
//     />

//   </div>
//   <textarea
//     placeholder="Your Message Here"
//     style={{
//       ...styles.textarea,
//       color: 'black',


//     }}
//   ></textarea>
//   <button type="submit" style={styles.button}>SUBMIT NOW ➜</button>
// </form>
//         </div>
//       </div>

//       {/* CSS for responsiveness */}
//       <style jsx>{`
//         .contact-map-form {
//           display: flex;
//           flex-direction: column;
//           gap: 20px;
//           padding: 20px;
//           margin-top: -40px;
//           background-color:#3b184e;
//         }

//         @media (min-width: 768px) {
//           .contact-map-form {
//             flex-direction: row;
//             justify-content: space-between;
//             align-items: flex-start;
//           }
//             . mapContainer{
//              width: "100%",
//       height: "300px",
//       borderRadius: "10px",
//       boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
//     },




//     }
//             }

//           .form-section {
//             flex: 1;
//             margin-left: 20px;
//           }

//           .map-container {
//             flex: 1;
//           }
//         }

//         @media (max-width: 767px) {
//           h2 {
//             font-size: 32px !important;
//           }

//           .google-map {
//             height: 250px !important;
//           }

//           .form-section {
//             padding: 20px !important;
//           }

//           .contact-map-form form input,
//           .contact-map-form form textarea {
//             font-size: 14px !important;

//           }

//           .contact-map-form form button {
//             width: 100% !important;
//           }
//         }
//       `}</style>
//     </div>
//     </section>
//   );
// };

// export default ContactMapForm;



// import React, { useState } from "react";
// import axios from "axios";

// const ContactMapForm = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });

//   const [statusMessage, setStatusMessage] = useState("");

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await axios.post(
//         "http://10.10.20.9:7007/Mamaswebsite-0.0.1-SNAPSHOT/contactus/form",
//         formData,
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       console.log("Success:", response.data);
//       setStatusMessage("Message sent successfully!");
//       setFormData({ name: "", email: "", phone: "", message: "" });
//     } catch (error) {
//       console.error("Submission failed:", error);
//       if (error.response) {
//         setStatusMessage(`Error: ${error.response.data.message || "Server error"}`);
//       } else if (error.request) {
//         setStatusMessage("No response from server. Please check the backend.");
//       } else {
//         setStatusMessage("Error in sending request.");
//       }
//     }
//   };

//   return (
//     <div style={{ backgroundColor: "#3b184e", padding: "40px", color: "white", marginTop:'30px' }}>
//       <h2 style={{ textAlign: "center", fontSize: "40px", marginBottom: "30px" }}>
//         Get in <span style={{ color: "#ffbe64" }}>Touch</span>
//       </h2>

//       <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
//         {/* Google Map */}
//         <div style={{ flex: "1 1 45%", height: "350px" }}>
//           <iframe
//             title="Google Map"
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7610.7433924449315!2d78.38240638937562!3d17.489761383659552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918dab342375%3A0x180a04af0c47f594!2sManjeera%20Trinity%20Corporate!5e0!3m2!1sen!2sin!4v1723212055136!5m2!1sen!2sin"
//             width="100%"
//             height="100%"
//             frameBorder="0"
//             style={{ borderRadius: "10px" }}
//             allowFullScreen=""
//             loading="lazy"
//           ></iframe>
//         </div>

//         {/* Form */}
//         <div style={{ flex: "1 1 45%" }}>
//           <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
//             <input
//               type="text"
//               name="name"
//               placeholder="Name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//               style={inputStyle}
//             />
//             <input
//               type="email"
//               name="email"
//               placeholder="Email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               style={inputStyle}
//             />
//             <input
//               type="text"
//               name="phone"
//               placeholder="Phone Number"
//               value={formData.phone}
//               onChange={handleChange}
//               required
//               style={inputStyle}
//             />
//             <textarea
//               name="message"
//               placeholder="Your Message"
//               value={formData.message}
//               onChange={handleChange}
//               required
//               style={{ ...inputStyle, height: "100px" }}
//             ></textarea>
//             <button
//               type="submit"
//               style={{
//                 padding: "12px",
//                 fontSize: "16px",
//                 backgroundColor: "#ffbe64",
//                 color: "#fff",
//                 border: "none",
//                 borderRadius: "5px",
//                 cursor: "pointer",
//               }}
//             >
//               SUBMIT NOW ➜
//             </button>
//             {statusMessage && (
//               <p style={{ marginTop: "10px", color: "#fff", textAlign: "center" }}>{statusMessage}</p>
//             )}
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// const inputStyle = {
//   padding: "10px",
//   fontSize: "14px",
//   borderRadius: "5px",
//   border: "none",
//   outline: "none",
//   width: "100%",
// };

// export default ContactMapForm;






// import React, { useState } from 'react';

// const ContactForm = () => {



//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
    
//   });

//   // const handleChange = (e) => {
//   //     const { id, value } = e.target;
//   //     setFormData((prev) => ({
//   //         ...prev,
//   //         [id]: value,
//   //     }));
//   // };

//   const handleChange = (e) => {
//     const { id, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [id]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const apiBody = {
//       name: formData.name,
//       emailId: formData.email,
//       mobileNumber: formData.phone,
//       message: formData.message,
    
//     };

//     try {
//       const response = await fetch("http://10.10.20.9:7007/Mamaswebsite-0.0.1-SNAPSHOT/contactus/form", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(apiBody),
//       });

//       if (response.ok) {
//         alert("Your details have been submitted successfully!");
//         setFormData({
//           name: "",
//           email: "",
//           phone: "",      
//           message: "",
        
//         });
//         // closePopup();
//       } else {
//         alert("There was an issue submitting your details.");
//       }
//     } catch (error) {
//       alert("Something went wrong. Please try again later.");
//     }
//   };

//   const inputStyle = {
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "1px solid #ccc",
//     fontFamily: "Roboto",
//   };



//   return (
//     <>
//       <section aria-label="section" className="no-bottom">
//         <div className="container-fluid">
//           <div className="row p-3-vh">
//             <div className="col-12 centered my-o" style={{backgroundColor:'#3b184e',marginTop:'30px'}}>
//               <div className="detailcontent text-center p-0">
//                 <div className="heading" style={{ color: 'white', letterSpacing: '0.025em',fontWeight:'bold' }}>
//                   Get in touch{' '}
//                   <span className="color" style={{ color: '#ffbe64', letterSpacing: '0.025em',fontWeight:'bold' }}>
//                     with us
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section aria-label="contact" style={{ padding: '20px',backgroundColor:'#3b184e',marginTop:'-16px'}}>
//         <div className="container-fluid">
//           <div className="row p-3-vh">

//             {/* Left side: Google Map */}
//             <div className="col-md-6">
//               <iframe
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7610.7433924449315!2d78.38240638937562!3d17.489761383659552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918dab342375%3A0x180a04af0c47f594!2sManjeera%20Trinity%20Corporate!5e0!3m2!1sen!2sin!4v1723212055136!5m2!1sen!2sin"
//                 width="100%"
//                 height="350"
//                 style={{ border: 0 }}
//                 allowFullScreen=""
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//               ></iframe>
//             </div>

//             {/* Right side: Contact Form */}
//             <div className="col-md-6">
             

//               <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
//                 <input id="name" value={formData.name} onChange={handleChange} type="text" placeholder="Name" required style={inputStyle} />
//                 <input id="email" value={formData.email} onChange={handleChange} type="email" placeholder="Email" required style={inputStyle} />
//                 <input id="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="Phone" required style={inputStyle} />
               
//                 <textarea id="message" value={formData.message} onChange={handleChange} placeholder="Message" rows="4" required style={{ ...inputStyle, resize: "vertical" }} />
//                 <button
//                   type="submit"
//                   style={{
//                     padding: "10px",
//                     fontSize: "14px",
//                     backgroundColor: "#ffbe64",
//                     color: "#fff",
//                     border: "none",
//                     borderRadius: "5px",
//                     fontWeight: "bold",
//                     cursor: "pointer",
//                     fontFamily: "Roboto",
//                   }}
//                 >
//                   Submit
//                 </button>
//               </form>
//             </div>

//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default ContactForm;



// import React, { useState } from 'react';

// const ContactForm = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     const { id, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [id]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const apiBody = {
//   name: formData.name,
//   emailId: formData.email,
//   mobileNumber: formData.phone,
//   message: formData.message,
// };

//     try {
//       const response = await fetch("http://10.10.20.9:7007/Mamaswebsite-0.0.1-SNAPSHOT/contactus/form", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(apiBody),
//       });

//       if (response.ok) {
//         alert("Your details have been submitted successfully!");
//         setFormData({
//           name: "",
//           email: "",
//           phone: "",
//           message: "",
//         });
//       } else {
//         alert("There was an issue submitting your details.");
//       }
//     } catch (error) {
//       alert("Something went wrong. Please try again later.");
//       console.error("Error submitting form:", error);
//     }
//   };

//   const inputStyle = {
//     padding: "10px",
//     fontSize: "14px",
//     borderRadius: "5px",
//     border: "1px solid #ccc",
//     fontFamily: "Roboto",
//   };

//   return (
//     <>
//      <section id="contact" style={{ paddingTop: "0px", marginTop: "30px",backgroundColor:'rgb(24 55 78)' }}>
//       <section aria-label="section" className="no-bottom">
//         <div className="container-fluid">
//           <div className="row p-3-vh">
//             <div className="col-12 centered my-o" style={{ backgroundColor: 'rgb(24 55 78)', marginTop: '30px' }}>
//               <div className="detailcontent text-center p-0">
//                 {/* <div className="heading" style={{ color: 'white', letterSpacing: '0.025em', fontWeight: 'bold' }}>
//                   Get in touch{' '}
//                   <span className="color" style={{ color: '#ffbe64', letterSpacing: '0.025em', fontWeight: 'bold' }}>
//                     with us
//                   </span>
//                 </div> */}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section aria-label="contact" style={{ padding: '20px', backgroundColor: 'rgb(24 55 78)', marginTop: '-16px' }}>
//         <div className="container-fluid">
//           <div className="row p-3-vh">

           
//             <div className="col-md-6">
//             <div className="headingsy" style={{ color: 'white', fontWeight: 'bold',fontSize:'50px',textAlign:'center',marginTop:'-45px' }}>
//                   Get in touch{' '}
//                   <span className="headingsy" style={{ color: '#ffbe64',  fontWeight: 'bold',fontSize:'50px',textAlign:'center' }}>
//                     with us
//                   </span>
//                 </div>
//               <iframe
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7610.7433924449315!2d78.38240638937562!3d17.489761383659552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918dab342375%3A0x180a04af0c47f594!2sManjeera%20Trinity%20Corporate!5e0!3m2!1sen!2sin!4v1723212055136!5m2!1sen!2sin"
//                 width="100%"
//                 height="350"
//                 style={{ border: 0 }}
//                 allowFullScreen=""
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//               ></iframe>
//             </div>

//             {/* Right side: Contact Form */}
//             <div className="col-md-6 form-contacts" style={{marginTop:'26px'}}>

//               <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
//                 <input
//                   id="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   type="text"
//                   placeholder="Name"
//                   required
//                   style={inputStyle}
//                 />
//                 <input
//                   id="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   type="email"
//                   placeholder="Email"
//                   required
//                   style={inputStyle}
//                 />
//                <input
//   id="phone"
//   value={formData.phone}
//   onChange={handleChange}
//   type="tel"
//   placeholder="Phone"
//   required
//   style={inputStyle}
// />

// <select
//   id="category"
//   name="category"
//   value={formData.category}
//   onChange={handleChange}
//   required
//   style={{
//     ...inputStyle,
//     padding: '10px',
//     fontSize: '16px',
//     marginTop: '10px',
//     backgroundColor: '#fff',
//     border: '1px solid #ccc',
//     borderRadius: '5px',
//   }}
// >
//   <option value="">Select Category</option>
//   <option value="co-working-space">Co-working Space</option>
//   <option value="commercial-space">Commercial Space</option>
//   <option value="laptop-services">Laptop Services</option>
//   <option value="Desktop-services">Desktop Services</option>
// </select>

//                 <textarea
//                   id="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   placeholder="Message"
//                   rows="4"
//                   required
//                   style={{ ...inputStyle, resize: "vertical" }}
//                 />
//                 <button
//                   type="submit"
//                   style={{
//                     padding: "10px",
//                     fontSize: "14px",
//                     backgroundColor: "#ffbe64",
//                     color: "#fff",
//                     border: "none",
//                     borderRadius: "5px",
//                     fontWeight: "bold",
//                     cursor: "pointer",
//                     fontFamily: "Roboto",
//                   }}
//                 >
//                   Submit
//                 </button>
//               </form>
//             </div>

//           </div>
//         </div>
//       </section>
//       </section>
//     </>
//   );
// };

// export default ContactForm;





// import React, { useState } from 'react';

// const MenuTable = () => {
//   const [expandedRow, setExpandedRow] = useState(null);

//   const toggleRow = (index) => {
//     setExpandedRow(expandedRow === index ? null : index);
//   };

//   return (
//     <div style={styles.container}>
//       {/* Header Buttons */}
//       <div style={styles.headerRow}>
//         <button style={styles.addPlus}>Add+</button>
//         <button style={styles.menuButton}>Menu</button>
//         <button style={styles.addItem}>Add Items</button>
//         <button style={styles.nonVeg}><span style={styles.redDot}></span> Non-Veg</button>
//         <div>
//           <button style={styles.importBtn}>Import</button>
//           <button style={styles.exportBtn}>Export</button>
//         </div>
//       </div>

//       {/* Table */}
//       <div style={styles.tableWrapper}>
//         <table style={styles.table}>
//           <thead>
//             <tr style={styles.theadRow}>
//               <th><input type="checkbox" /></th>
//               <th>S.No</th>
//               <th>Category</th>
//               <th>Image</th>
//               <th>Price</th>
//               <th>Quantity</th>
//               <th>Consumed</th>
//               <th>Balance</th>
//               <th>Item Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {/* Parent Row */}
//             <tr>
//               <td><input type="checkbox" /></td>
//               <td>1</td>
//               <td>Biryani</td>
//               <td><img src="/biryani.jpg" alt="biryani" style={styles.image} /></td>
//               <td>-</td>
//               <td>-</td>
//               <td>-</td>
//               <td>-</td>
//               <td>-</td>
//               <td>
//                 <button onClick={() => toggleRow(1)} style={styles.addBtn}>Add</button>
//                 <button style={styles.editBtn}>✎</button>
//                 <button style={styles.deleteBtn}>🗑</button>
//               </td>
//             </tr>

//             {/* Expanded Child Row */}
//             {expandedRow === 1 && (
//               <tr style={styles.childRow}>
//                 <td></td>
//                 <td colSpan="2">↳ CHIKENRICE</td>
//                 <td><img src="/biryani.jpg" alt="biryani" style={styles.image} /></td>
//                 <td>₹200</td>
//                 <td>20</td>
//                 <td>0</td>
//                 <td>20</td>
//                 <td>
//                   <label style={styles.toggleLabel}>
//                     <input type="checkbox" defaultChecked />
//                     <span style={styles.slider}></span>
//                   </label>
//                   <span style={{ marginLeft: 10 }}>Show</span>
//                 </td>
//                 <td>
//                   <button style={styles.editBtn}>✎</button>
//                   <button style={styles.deleteBtn}>🗑</button>
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// // 📌 Inline Styles (Internal CSS)
// const styles = {
//   container: {
//     padding: 20,
//     fontFamily: 'Arial, sans-serif',
//     maxWidth: '100%',
//     overflowX: 'auto',
//   },
//   headerRow: {
//     display: 'flex',
//     gap: 20,
//     marginBottom: 20,
//     flexWrap: 'wrap',
//     alignItems: 'center',
//   },
//   addPlus: {
//     backgroundColor: '#b565e0',
//     color: 'white',
//     padding: '10px 15px',
//     border: 'none',
//     borderRadius: 8,
//     fontWeight: 'bold',
//   },
//   menuButton: {
//     backgroundColor: '#ddd',
//     padding: '10px 20px',
//     border: 'none',
//     borderRadius: 10,
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   addItem: {
//     backgroundColor: '#b565e0',
//     color: 'white',
//     padding: '10px 25px',
//     border: 'none',
//     borderRadius: 12,
//     fontWeight: 'bold',
//     fontSize: 18,
//   },
//   nonVeg: {
//     backgroundColor: '#eee',
//     padding: '10px 20px',
//     border: 'none',
//     borderRadius: 10,
//     fontWeight: 'bold',
//     display: 'flex',
//     alignItems: 'center',
//   },
//   redDot: {
//     width: 12,
//     height: 12,
//     backgroundColor: 'red',
//     borderRadius: '50%',
//     display: 'inline-block',
//     marginRight: 8,
//   },
//   importBtn: {
//     backgroundColor: '#b565e0',
//     color: 'white',
//     padding: '10px 15px',
//     border: 'none',
//     borderRadius: 8,
//     fontWeight: 'bold',
//     marginRight: 10,
//   },
//   exportBtn: {
//     backgroundColor: '#b565e0',
//     color: 'white',
//     padding: '10px 15px',
//     border: 'none',
//     borderRadius: 8,
//     fontWeight: 'bold',
//   },
//   tableWrapper: {
//     overflowX: 'auto',
//   },
//   table: {
//     width: '100%',
//     borderCollapse: 'collapse',
//     minWidth: 900,
//   },
//   theadRow: {
//     backgroundColor: '#b565e0',
//     color: 'white',
//     textAlign: 'left',
//   },
//   image: {
//     width: 50,
//     height: 50,
//     borderRadius: 10,
//   },
//   addBtn: {
//     backgroundColor: '#00c2b2',
//     color: 'white',
//     padding: '5px 10px',
//     border: 'none',
//     borderRadius: 6,
//     marginRight: 5,
//     cursor: 'pointer',
//   },
//   editBtn: {
//     backgroundColor: '#fff',
//     color: 'green',
//     padding: '5px 10px',
//     border: '2px solid green',
//     borderRadius: 6,
//     marginRight: 5,
//     cursor: 'pointer',
//   },
//   deleteBtn: {
//     backgroundColor: '#fff',
//     color: 'red',
//     padding: '5px 10px',
//     border: '2px solid red',
//     borderRadius: 6,
//     cursor: 'pointer',
//   },
//   childRow: {
//     backgroundColor: '#f9f9f9',
//   },
//   toggleLabel: {
//     position: 'relative',
//     display: 'inline-block',
//     width: 40,
//     height: 24,
//   },
//   slider: {
//     position: 'absolute',
//     cursor: 'pointer',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: '#ccc',
//     borderRadius: 34,
//     transition: '.4s',
//   },
// };

// export default MenuTable;




// import React, { useState } from 'react';

// const MenuTable = () => {
//   const [expandedRow, setExpandedRow] = useState(null);
//   const [childItems, setChildItems] = useState([]);
//   const [editIndex, setEditIndex] = useState(null);
//   const [itemStatus, setItemStatus] = useState({});

//   const toggleRow = (index) => {
//     setExpandedRow(expandedRow === index ? null : index);
//   };

//   const addChildItem = () => {
//     const newItem = {
//       name: 'Chicken Rice',
//       image: '/biryani.jpg',
//       price: 200,
//       quantity: 20,
//       consumed: 0,
//       show: true,
//     };
//     setChildItems([...childItems, newItem]);
//   };

//   const handleEdit = (index) => {
//     setEditIndex(index);
//   };

//   const handleInputChange = (e, index, key) => {
//     const updatedItems = [...childItems];
//     updatedItems[index][key] = e.target.value;
//     setChildItems(updatedItems);
//   };

//   const toggleStatus = (index) => {
//     const updatedItems = [...childItems];
//     updatedItems[index].show = !updatedItems[index].show;
//     setChildItems(updatedItems);
//   };

//   const deleteChild = (index) => {
//     const updatedItems = [...childItems];
//     updatedItems.splice(index, 1);
//     setChildItems(updatedItems);
//   };

//   return (
//     <div style={styles.container}>
//       {/* Header Buttons */}
//       <div style={styles.headerRow}>
//         <button style={styles.addPlus}>Add+</button>
//         <button style={styles.menuButton}>Menu</button>
//         <button style={styles.addItem}>Add Items</button>
//         <button style={styles.nonVeg}><span style={styles.redDot}></span> Non-Veg</button>
//         <div>
//           <button style={styles.importBtn}>Import</button>
//           <button style={styles.exportBtn}>Export</button>
//         </div>
//       </div>

//       {/* Table */}
//       <div style={styles.tableWrapper}>
//         <table style={styles.table}>
//           <thead>
//             <tr style={styles.theadRow}>
//               <th><input type="checkbox" /></th>
//               <th>S.No</th>
//               <th>Category</th>
//               <th>Image</th>
//               <th>Price</th>
//               <th>Quantity</th>
//               <th>Consumed</th>
//               <th>Balance</th>
//               <th>Item Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {/* Parent Row */}
//             <tr>
//               <td><input type="checkbox" /></td>
//               <td>1</td>
//               <td>Biryani</td>
//               <td><img src="/biryani.jpg" alt="biryani" style={styles.image} /></td>
//               <td>-</td>
//               <td>-</td>
//               <td>-</td>
//               <td>-</td>
//               <td>-</td>
//               <td>
//                 <button onClick={() => toggleRow(1)} style={styles.addBtn}>Add</button>
//                 <button style={styles.editBtn}>✎</button>
//                 <button style={styles.deleteBtn}>🗑</button>
//               </td>
//             </tr>

//             {/* Expanded Child Rows */}
//             {expandedRow === 1 &&
//               childItems.map((item, index) => (
//                 <tr key={index} style={styles.childRow}>
//                   <td></td>
//                   <td colSpan="2">↳ {item.name}</td>
//                   <td><img src={item.image} alt="food" style={styles.image} /></td>
//                   <td>
//                     {editIndex === index ? (
//                       <input
//                         type="number"
//                         value={item.price}
//                         onChange={(e) => handleInputChange(e, index, 'price')}
//                         style={styles.input}
//                       />
//                     ) : (
//                       `₹${item.price}`
//                     )}
//                   </td>
//                   <td>
//                     {editIndex === index ? (
//                       <input
//                         type="number"
//                         value={item.quantity}
//                         onChange={(e) => handleInputChange(e, index, 'quantity')}
//                         style={styles.input}
//                       />
//                     ) : (
//                       item.quantity
//                     )}
//                   </td>
//                   <td>{item.consumed}</td>
//                   <td>{item.quantity - item.consumed}</td>
//                   <td>
//                     <label style={styles.toggleLabel}>
//                       <input
//                         type="checkbox"
//                         checked={item.show}
//                         onChange={() => toggleStatus(index)}
//                       />
//                       <span
//                         style={{
//                           ...styles.slider,
//                           backgroundColor: item.show ? '#28a745' : '#ccc',
//                         }}
//                       ></span>
//                     </label>
//                     <span style={{ marginLeft: 10 }}>
//                       {item.show ? 'Show' : 'Close'}
//                     </span>
//                   </td>
//                   <td>
//                     {editIndex === index ? (
//                       <button
//                         onClick={() => setEditIndex(null)}
//                         style={{ ...styles.editBtn, backgroundColor: '#28a745', color: 'white' }}
//                       >
//                         Save
//                       </button>
//                     ) : (
//                       <button onClick={() => handleEdit(index)} style={styles.editBtn}>✎</button>
//                     )}
//                     <button onClick={() => deleteChild(index)} style={styles.deleteBtn}>🗑</button>
//                   </td>
//                 </tr>
//               ))}

//             {/* Add new child item button row */}
//             {expandedRow === 1 && (
//               <tr>
//                 <td colSpan="10" style={{ textAlign: 'center' }}>
//                   <button onClick={addChildItem} style={styles.addBtn}>+ Add Child Item</button>
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     padding: 20,
//     fontFamily: 'Arial, sans-serif',
//     maxWidth: '100%',
//     overflowX: 'auto',
//   },
//   headerRow: {
//     display: 'flex',
//     gap: 20,
//     marginBottom: 20,
//     flexWrap: 'wrap',
//     alignItems: 'center',
//   },
//   addPlus: {
//     backgroundColor: '#b565e0',
//     color: 'white',
//     padding: '10px 15px',
//     border: 'none',
//     borderRadius: 8,
//     fontWeight: 'bold',
//   },
//   menuButton: {
//     backgroundColor: '#ddd',
//     padding: '10px 20px',
//     border: 'none',
//     borderRadius: 10,
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   addItem: {
//     backgroundColor: '#b565e0',
//     color: 'white',
//     padding: '10px 25px',
//     border: 'none',
//     borderRadius: 12,
//     fontWeight: 'bold',
//     fontSize: 18,
//   },
//   nonVeg: {
//     backgroundColor: '#eee',
//     padding: '10px 20px',
//     border: 'none',
//     borderRadius: 10,
//     fontWeight: 'bold',
//     display: 'flex',
//     alignItems: 'center',
//   },
//   redDot: {
//     width: 12,
//     height: 12,
//     backgroundColor: 'red',
//     borderRadius: '50%',
//     display: 'inline-block',
//     marginRight: 8,
//   },
//   importBtn: {
//     backgroundColor: '#b565e0',
//     color: 'white',
//     padding: '10px 15px',
//     border: 'none',
//     borderRadius: 8,
//     fontWeight: 'bold',
//     marginRight: 10,
//   },
//   exportBtn: {
//     backgroundColor: '#b565e0',
//     color: 'white',
//     padding: '10px 15px',
//     border: 'none',
//     borderRadius: 8,
//     fontWeight: 'bold',
//   },
//   tableWrapper: {
//     overflowX: 'auto',
//   },
//   table: {
//     width: '100%',
//     borderCollapse: 'collapse',
//     minWidth: 900,
//   },
//   theadRow: {
//     backgroundColor: '#b565e0',
//     color: 'white',
//     textAlign: 'left',
//   },
//   image: {
//     width: 50,
//     height: 50,
//     borderRadius: 10,
//   },
//   input: {
//     width: 60,
//     padding: 4,
//     borderRadius: 4,
//     border: '1px solid #ccc',
//   },
//   addBtn: {
//     backgroundColor: '#00c2b2',
//     color: 'white',
//     padding: '5px 10px',
//     border: 'none',
//     borderRadius: 6,
//     marginRight: 5,
//     cursor: 'pointer',
//   },
//   editBtn: {
//     backgroundColor: '#fff',
//     color: 'green',
//     padding: '5px 10px',
//     border: '2px solid green',
//     borderRadius: 6,
//     marginRight: 5,
//     cursor: 'pointer',
//   },
//   deleteBtn: {
//     backgroundColor: '#fff',
//     color: 'red',
//     padding: '5px 10px',
//     border: '2px solid red',
//     borderRadius: 6,
//     cursor: 'pointer',
//   },
//   childRow: {
//     backgroundColor: '#f9f9f9',
//   },
//   toggleLabel: {
//     position: 'relative',
//     display: 'inline-block',
//     width: 40,
//     height: 24,
//   },
//   slider: {
//     position: 'absolute',
//     cursor: 'pointer',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     borderRadius: 34,
//     transition: '.4s',
//   },
// };

// export default MenuTable;

