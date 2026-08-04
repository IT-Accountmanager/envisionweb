import React from 'react';
import TargetIcon from '../img/img/Untitled-1.jpg';
import PreferredIcon from '../img/aaaservices/man.png';
import ValuesIcon from '../img/aaaservices/client.png';
import AboutUsImage from '../img/banner/about-us.png';

const AboutUs = () => {
    return (
        <div>
            <style>{`
        .about-us-section {
          background-color: #6EBF8B;
          padding: 40px 20px;
          color: white;
          text-align: center;
        }

        .about-us-section h1 {
          font-size: 48px;
          margin-bottom: 10px;
          font-weight: bold;
        }

        .about-us-section hr {
          width: 10%;
          border: 1px solid white;
          margin: 10px auto;
        }

        .about-us-container {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          padding: 40px;
          gap: 30px;
          background-color: #fff;
          flex-wrap: wrap; /* Added to make it responsive */
        }

        .about-us-content {
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          gap: 30px;
          width: 100%;
          max-width: 600px; /* Limit width for larger screens */
        }

        .about-us-content .icon-section {
          display: flex;
          align-items: center;
          gap: 15px;
          background-color: #f7f7f7;
          padding: 28px;
          border-radius: 136px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .about-us-content .icon {
          width: 40px;
          height: 40px; /* Increased size for better visibility */
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #6EBF8B;
          border-radius: 50%;
          overflow: hidden;
        }

        .about-us-content .icon img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .about-us-content h3 {
          font-size: 24px;
          margin: 0;
        }

        .about-us-content p {
          font-size: 16px;
          color: #555;
          margin: 5px 0 0;
        }

        .about-us-image img {
          max-width: 400px;
          height: auto;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        /* Responsive styles */
        @media (max-width: 768px) {
          .about-us-section h1 {
            font-size: 32px;
          }

          .about-us-container {
            flex-direction: column;
            padding: 20px;
          }

          .about-us-content {
            width: 100%;
            max-width: 100%;
          }

          .about-us-content .icon-section {
            flex-direction: column;
            text-align: center;
          }

          .about-us-image img {
            max-width: 100%;
            margin-top: 20px;
          }
        }

        @media (max-width: 480px) {
          .about-us-section h1 {
            font-size: 24px;
          }

          .about-us-container {
            padding: 15px;
          }

          .about-us-content h3 {
            font-size: 20px;
          }

          .about-us-content p {
            font-size: 14px;
          }

          .about-us-content .icon-section {
            padding: 20px;
            gap: 10px;
          }

          .about-us-content .icon {
            width: 35px;
            height: 35px;
          }

          .about-us-image img {
            max-width: 90%;
          }
        }
      `}</style>

            <div className="about-us-section">
                <h1><span style={{ color: 'black' }}>About</span> <span style={{ color: 'skyblue' }}>us</span></h1>

                <hr style={{ borderColor: 'white' }} />
            </div>


            <div className="about-us-container">
                <div className="about-us-content">
                    <div className="icon-section">
                        <div className="icon">
                            <img src={TargetIcon} alt="Target Audience Icon" />
                        </div>
                        <div className="text-section">
                            <h3>Target Audiences</h3>
                            <p>This slide is 100% editable. Adapt it to your needs and capture your audience’s attention.</p>
                        </div>
                    </div>

                    <div className="icon-section">
                        <div className="icon">
                            <img src={PreferredIcon} alt="Preferred by Many Icon" />
                        </div>
                        <div className="text-section">
                            <h3>Preferred by Many</h3>
                            <p>This slide is 100% editable. Adapt it to your needs and capture your audience’s attention.</p>
                        </div>
                    </div>

                    <div className="icon-section">
                        <div className="icon">
                            <img src={ValuesIcon} alt="Values Client Icon" />
                        </div>
                        <div className="text-section">
                            <h3>Values Client</h3>
                            <p>This slide is 100% editable. Adapt it to your needs and capture your audience’s attention.</p>
                        </div>
                    </div>
                </div>

                <div className="about-us-image">
                    <img src={AboutUsImage} alt="About Us" />
                </div>
            </div>
        </div>
    );
};

export default AboutUs;






