 




import React from 'react';
import img1 from '../img/aaaservices/ITS.png';
import img2 from '../img/aaaservices/ITS1.jpg';
import img3 from '../img/aaaservices/ITS2.jpg';

const offerings = [
  {
    image: img1,
    title: "WEB DEVELOPEMENT SOLUTION",
    subtitle:
      "Web development is the backbone of creating engaging, functional, and user-friendly websites and web applications. This guide delves into the various aspects of web development solutions, from fundamental concepts to the latest technologies and trends shaping the industry.",
    link: "/InformationWebpage",
  },
  {
    image: img2,
    title: "MOBILE APPLICATION SOLUTIONS",
    subtitle:
      "Mobile application development is the process of creating software applications that run on mobile devices. With the explosive growth of mobile usage, businesses and developers are increasingly focusing on building engaging, high-performing apps. This guide explores the essential aspects of mobile application development, from the basic concepts to the latest trends and technologies.",
    link: "/Mobileapplictionpage",
  },
  {
    image: img3,
    title: "ERP PLATFORM SOLUTIONS ",
    subtitle:
      "An ERP (Enterprise Resource Planning) platform is a comprehensive software system that integrates various business processes and functions within an organization into an unified system. This allows for seamless data flow, better information accessibility, and improved management of business operations. ERPs are used to manage a wide range of business activities, including finance, human resources, manufacturing, supply chain, services, procurement, and more.",
    link: "/ErpsolutionPage",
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
  <span className="gold-text">{item.title.split(' ')[0]}</span>{' '}
  <span className="white-text">{item.title.split(' ').slice(1).join(' ')}</span>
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
          background-color: rgb(255, 255, 255,0.0);
        }

        .offering-heading {
          font-size: 48px;
          font-weight: bold;
          color: rgba(255, 255, 255, 1);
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
          padding: 20px;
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
