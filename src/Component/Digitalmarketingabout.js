

import React, { useState } from "react";
import { motion } from "framer-motion";
import PersonImage from "../img/aaaservices/digital-market.jpg"; // Update the path


const BusinessPromo = () => {
    const [showPopup, setShowPopup] = useState(false);

    const togglePopup = () => {
        setShowPopup(!showPopup);
    };



    return (
        <>
            <style>{`
        .containerss {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          padding: 50px;
          font-family: Arial, sans-serif;
          height: auto;
        //    margin-top:30px;
          background-color:white;
          overflow: hidden;
          flex-wrap: wrap;
        //   padding-top: 1px;
        //   padding-bottom: 1px;
        }

        .text-sectiony {
          max-width: 50%;
          text-align: left;
        }

        .image-sectiony {
          display: flex;
          justify-content: flex-start;
          width: 50%;
        }

        .imagess {
          width: 100%;
          max-width: 681px;
          border-radius: 10px;
        }

        .headingyss {
          font-size: 36px;
          font-weight: bold;
          color: #0e7f9d;
          text-align:left;
        }

        .bold {
          color: #ffe124;
        }

        .highlighted {
          color: #0e7f9d;
          border-bottom: 3px solid #ffe124;
          display: inline-block;
          text-align:left;
        }

        .paragraph {
          font-size: 17px;
          color: black;
          margin: 10px 0 20px;
          text-align:left;
          font-family: 'Poppins', sans-serif;
        }

        .buttonContainer {
          margin-top: 20px;
        }

        .downloadBtn {
          background-color: #ffe124;
          color: #2a0947;
          padding: 12px 25px;
          font-size: 20px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: 0.3s ease;
          font-weight: bold;
        }

        .popupOverlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .popupInner {
          background: white;
          padding: 30px;
          border-radius: 10px;
          text-align: center;
          position: relative;
          max-width: 400px;
          animation: slideUp 0.4s ease;
        }

        .closeBtn {
          position: absolute;
          top: 10px;
          right: 15px;
          font-size: 20px;
          background: none;
          border: none;
          cursor: pointer;
        }

        .scannerImg {
          width: 200px;
          height: auto;
          margin-bottom: 15px;
        }

        @media (max-width: 768px) {
          .containerss {
            flex-direction: column-reverse;
            height: auto;
          }

          .text-sectiony,
          .image-sectiony {
            max-width: 100%;
            width: 100%;
            text-align: center;
            justify-content: center;
          }

          .headingyss {
            font-size: 36px;
          }

          .imagess {
            max-width: 90%;
            margin: 0 auto;
          }
        }

        @media (max-width: 480px) {
          .headingyss {
            font-size: 30px;
          }

          .paragraph {
            font-size: 14px;
          }

          .downloadBtn {
            font-size: 16px;
            padding: 10px 20px;
          }

          .scannerImg {
            width: 150px;
          }
        }
      `}</style>

            <div className="containerss">
                {/* Image Section - LEFT */}


                {/* Text Section - RIGHT */}


                <motion.div
                    className="image-sectiony"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <img src={PersonImage} alt="Person" className="imagess" />
                </motion.div>

                <motion.div
                    className="text-sectiony"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <p className="headingyss">
                    Digital Marketing  <span className="bold">Solutions </span> <br />
                  
                        {/* <span className="bold"></span>  <br /> */}
                       
                    </p>
                  
                    <p className="paragraph">
                        <strong style={{fontWeight:'bold',color:'gold'}}> Expertise and Experience:</strong> With years of experience in the digital marketing industry, our team brings a wealth of knowledge and expertise to every project. We stay ahead of the curve with the latest trends and best practices to deliver results that exceed expectations
                    </p>
                    <p className="paragraph">
                    <strong style={{fontWeight:'bold',color:'gold'}}> Customized Strategies: </strong>   We understand that every business is unique, which is why we take a tailored approach to every client. Our strategies are customized to align with your business goals, target audience, and budget, ensuring maximum effectiveness and ROI.
                    </p>
                    <p className="paragraph">
                    <strong style={{fontWeight:'bold',color:'gold'}}> Creative Excellence:</strong> Creativity is at the heart of everything we do. Whether it's crafting compelling content, designing eye-catching visuals, or producing captivating videos, we strive for excellence in every aspect of our work.
                    </p>
                    <p className="paragraph">
                    <strong style={{fontWeight:'bold',color:'gold'}}>Data-Driven Results:</strong> We believe in the power of data to drive informed decision-making. Our strategies are backed by comprehensive data analysis and insights, allowing us to continuously optimize and improve your digital marketing campaigns for maximum results.
                    </p>
                   


                </motion.div>

            </div>
        </>
    );
};

export default BusinessPromo;
