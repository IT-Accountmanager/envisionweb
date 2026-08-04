import React from "react";
import img1 from "../img/aaaservices/DIG2.jpg";
import img2 from "../img/aaaservices/DIG1.jpg";
import img3 from "../img/aaaservices/DIG3.jpg";

const offerings = [
  {
    image: img1,
    title: "DIGITAL MARKETING SOLUTION",
    subtitle:
      "Digital marketing encompasses a broad spectrum of strategies and tactics used to promote products, services, or brands through digital channels. It leverages the power of the internet and electronic devices to reach and engage with audiences in ways that traditional marketing cannot. This guide provides an overview of key digital marketing components, illustrating how they can be effectively utilized to achieve business objectives.",
    link: "/DigitalMarketingSolutionpage",
  },
  {
    image: img2,
    title: "GRAPHIC DESIGN SOLUTIONS",
    subtitle:
      "Graphic design solutions encompass a wide range of services and tools aimed at creating visual content that communicates messages effectively and attractively. These solutions are vital for businesses, organizations, and individuals looking to convey their brand identity, promote products or services, and engage their audience through compelling visuals. Here’s an overview of what graphic design solutions entail, their applications, and how they can be utilized to enhance visual communication.",
    link: "/Graphicsdesignpage",
  },
  {
    image: img3,
    title: "MULTI MEDIA  SOLUTIONS ",
    subtitle:
      "Multimedia solutions integrate various forms of media—such as text, images, video, audio, and interactive content—to create engaging and immersive experiences for users. These solutions are crucial for businesses, educational institutions, entertainment industries, and other organizations aiming to communicate effectively and captivate their audience. This guide explores the components, applications, tools, and benefits of multimedia solutions, illustrating their vital role in modern digital communication.",
    link: "/Multimediasolutionpage",
  },
];

const OurOffering = () => {
  return (
    <div className="offering-wrapper">
      <h2 className="offering-heading">
        OUR <span className="highlight">OFFERING</span>
      </h2>

      <div className="offering-cards">
        {offerings.map((item, index) => (
          <div className="offering-card" key={index}>
            <img src={item.image} alt={item.title} />
            <div className="overlay">
              <div className="text-container">
                <h3 className="heading-text">
                  <span className="gold-text">{item.title.split(" ")[0]}</span>{" "}
                  <span className="white-text">
                    {item.title.split(" ").slice(1).join(" ")}
                  </span>
                </h3>
                <p className="sub-text">{item.subtitle}</p>
                <a href={item.link} className="view-more">
                  View More
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .offering-wrapper {
          padding: 40px 20px;
          text-align: center;
          background-color: #fff;
        }

        .offering-heading {
          font-size: 48px;
          font-weight: bold;
          color: rgb(12, 133, 155);
        }

        .highlight {
          color: gold;
        }

        .offering-cards {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 30px;
          margin-top: 40px;
        }

        .offering-card {
          position: relative;
          width: 100%;
          max-width: 380px;
          height: 420px;
          overflow: hidden;
          border-radius: 18px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
          cursor: pointer;
          transition: transform 0.4s ease;
        }

        .offering-card:hover {
          transform: scale(1.02);
        }

        .offering-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .offering-card:hover img {
          transform: scale(1.08);
        }

        .overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 20px;
          background: linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.3) 70%);
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          height: 100%;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .offering-card:hover .overlay {
          opacity: 1;
        }

        .text-container {
          background-color: rgba(0, 0, 0, 0.6);
          // padding: 20px;
          border-radius: 10px;
          width: 100%;
        }

        .heading-text {
          font-size: 22px;
          font-weight: bold;
          .gold-text {
  color: gold;
}

.white-text {
  color: white;
}
          margin-bottom: 10px;
          transform: translateY(30px);
          opacity: 0;
          transition: all 0.4s ease;
        }

        .offering-card:hover .heading-text {
          transform: translateY(0);
          opacity: 1;
        }

        .sub-text {
          font-size: 14px;
          font-weight: 500;
          color: gold;
          margin-bottom: 15px;
          opacity: 0;
          transition: opacity 0.4s ease 0.2s;
        }

        .offering-card:hover .sub-text {
          opacity: 1;
        }

        .view-more {
          display: inline-block;
          padding: 10px 20px;
          background-color: gold;
          color: #000;
          font-weight: bold;
          text-decoration: none;
          border-radius: 5px;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.4s ease 0.4s;
        }

        .offering-card:hover .view-more {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .offering-heading {
            font-size: 36px;
          }

          .offering-card {
            height: 360px;
          }

          .heading-text {
            font-size: 18px;
          }

          .sub-text {
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .offering-heading {
            font-size: 28px;
          }

          .offering-card {
            max-width: 100%;
            height: 300px;
          }
        }
      `}</style>
    </div>
  );
};

export default OurOffering;
