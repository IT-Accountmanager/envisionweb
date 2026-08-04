import React from "react";
import thinkerImage from "./sir-img.png"; // Replace with your image path

const BigThinkerSection = () => {
  return (
    <div className="big-thinker-container">
      <div className="text-section">
        <h2 className="heading-title">
          <span className="italic">THE</span>{" "}
          <span className="big-text">BIG</span>{" "}
          <span className="italic">THINKERS</span>
        </h2>
        <h1 className="main-heading">
          <span className="gold-text">Atomized:</span> How Engineering on <br />
          a Tiny Scale Is Driving Big <br />
          Advancements
        </h1>

        <div className="speaker-info">
          {/* <div className="line" /> */}
          <div className="speaker-details">
            <h3></h3>
            <p> </p>
          </div>
        </div>

        {/* <button className="learn-more-btn"> </button> */}
      </div>

      <div className="image-section">
        <img src={thinkerImage} alt="Speaker" />
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }

        .big-thinker-container {
          display: flex;
          flex-wrap: wrap;
          padding-bottom:30px;
          justify-content: space-between;
          align-items: center;
          background-color: #000;
          color: #fff;
          padding: 60px 40px;
          font-family: 'Segoe UI', 'SS Pro', sans-serif;
          background-image: radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .text-section {
          flex: 1;
          min-width: 300px;
          max-width: 700px;
          padding-right: 20px;
        }

        .heading-title {
          font-size: 28px;
          font-weight: 400;
          margin-bottom: 15px;
          
        }

        .italic {
          font-style: bold;
        }

        .big-text {
          color: gold;
          font-weight: bold;
          font-style: bold;
        }

        .main-heading {
          font-size: 42px;
          font-weight: 700;
        //   line-height: 1.4;
          margin: 25px 0;
          color: white;
        }

        .gold-text {
          color: gold;
          font-weight: bold;
        }

        .speaker-info {
          display: flex;
          align-items: center;
          margin: 25px 0;
        }

        .line {
          width: 50px;
          height: 2px;
          background-color: white;
          margin-right: 15px;
        }

        .speaker-details h3 {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
          color: white;
        }

        .speaker-details p {
          margin: 5px 0 0;
          color: #e30613;
          font-size: 15px;
        }

        .learn-more-btn {
          background-color: transparent;
          color: #fff;
          border: 1px solid white;
          padding: 12px 24px;
          font-size: 15px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 20px;
        }

        .learn-more-btn:hover {
          background-color: white;
          color: #000;
        }

        .image-section {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: 300px;
        }

        .image-section img {
          width: 100%;
          max-width: 100%;
          max-height: 580px;
          height:auto;
          object-fit: contain;
        }

        @media (max-width: 768px) {
          .big-thinker-container {
            flex-direction: column;
            text-align: center;
            padding: 30px 20px;
          }

          .text-section {
            padding-right: 0;
          }

          .speaker-info {
            justify-content: center;
          }

          .main-heading {
            font-size: 30px;
          }

          .heading-title {
            font-size: 22px;
          }

          .image-section img {
            max-width: 300px;
          }
        }
      `}</style>
    </div>
  );
};

export default BigThinkerSection;
