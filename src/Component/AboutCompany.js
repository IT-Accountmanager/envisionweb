 

import React from "react";
import { motion } from "framer-motion";
import aboutUsImage from "../img/aaaservices/bedroom-7132434_1280.jpg"; // Import the image

const AboutUs = () => {
  return (
    <section 
      className="about-area ptb-100"
      style={{ 
        // boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)", 
        padding: "0px 0",
       
      }}
    >
      <div className="container">
        <div 
          className="row align-items-center"
          style={{ display: "flex", flexWrap: "wrap",marginTop:'34px' }}
        >

          {/* Left Side: About Content (Text) */}
          <motion.div
            className="col-lg-6 col-md-12"
            initial={{ x: "-100vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{
              textAlign: "left",
              maxWidth: "600px", // Control text width
            }}
          >
            <h1 
              style={{ 
                fontSize: "42px", 
                fontFamily: "Lato, sans-serif", 
                position: "relative", 
                display: "inline-block"
              }}
            >
              About <span style={{ color: "rgb(12, 15, 187)" }}>Us</span>
              <span
                style={{
                  position: "absolute",
                  bottom: "-8px",
                  left: "0",
                  width: "50%",
                  height: "2px",
                  backgroundColor: "#000",
                }}
              />
            </h1>

            <p style={{ fontSize: "16px", textAlign: "left", lineHeight: "1.8" }}>
              Welcome to{" "}
              <span style={{ fontFamily: "Raqupine Regular", color: "rgb(235, 195, 101)" }}>
                
              </span>, started its journey on 23rd Dec 2022 with the mission to offer timely and professional transfer service . Initially started with few cars, today the company runs more than 1000+ cars. Backed with dedicated professional in frontend and backend, we offer personalized service to guest seeking our service. As the leading car rental service in Hyderabad, we offer wide range of premium vehicles for corporate and leisure travellers in these cities..
            </p>
            
          </motion.div>

          {/* Right Side: About Image */}
          <motion.div
            className="col-lg-6 col-md-12 text-center"
            initial={{ x: "100vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div>
              <img
                src={aboutUsImage}
                alt="About Us"
                className="img-fluid"
                style={{
                  maxWidth: "100%", 
                  height: "334px",
                  borderRadius: "10px",
                  display: "block",
                  marginLeft: "auto"  // Align image to right side
                }}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;







