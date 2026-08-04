


import React from 'react';
import Slider from 'react-slick';
import img1 from '../img/aaaservices/sap-erp.jpg';
import img2 from '../img/aaaservices/oracle-erp.jpg';
import img3 from '../img/aaaservices/ms.jpg';
import img4 from '../img/aaaservices/net.jpg';
import img5 from '../img/aaaservices/infro-erp.jpg';



import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const offerings = [
  {
    image: img1,
    title: ["SAP ERP",  ],
   
  },
  {
    image: img2,
    title: ["Oracle ERP Cloud",  ],
   
  },
  {
    image: img3,
    title: ["Microsoft Dynamics 365",  ],
   
  },
  {
    image: img4,
    title: ["NetSuite",  ],
   
  },
  {
    image: img5,
    title: ["Infor ERP",  ],
   
  },
 
];

const settings = {
  dots: false,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  pauseOnHover: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

const OurOffering = () => {
  return (
    <div className="offering-wrapper">
      {/* <h2 className="offering-heading">
        OUR <span className="highlight">OFFERING</span>
      </h2> */}

      <div className="offering-container">
        <Slider {...settings}>
          {offerings.map((item, index) => (
            <a
              href={item.link}
              className="offering-card"
              key={index}
              target="_self"
            >
              <img src={item.image} alt={item.title.join(" ")} />
              <div className="overlay">
                <div className="text-container">
                  {item.title.map((line, idx) => (
                    <h3 className="heading-text" key={idx}>{line}</h3>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </Slider>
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

        .offering-container {
          max-width: 1200px;
          margin: 0 auto;
          background-color:white;
        }

        .offering-card img {
  width: 100%;
  height: 320px;
  object-fit: cover;
  transition: transform 0.4s ease;
}

        .offering-card img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .offering-card:hover img {
          transform: scale(1.05);
        }

        .overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 20px;
          background: linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.3) 70%);
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
        }

        .text-container {
          text-align: center;
        }

        .heading-text {
          color: white;
          font-size: 20px;
          font-weight: bold;
          margin: 5px 0;
        }

        @media (max-width: 1024px) {
          .offering-card {
            height: 360px;
          }
        }

        @media (max-width: 768px) {
          .offering-heading {
            font-size: 36px;
          }

          .offering-card {
            height: 320px;
          }
        }
      `}</style>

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

