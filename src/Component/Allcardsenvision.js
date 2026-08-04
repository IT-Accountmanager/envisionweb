 
import React from 'react';
import img1 from '../img/aaaservices/me.webp';
import img5 from '../img/aaaservices/info.jpg';
import img9 from '../img/aaaservices/Digital-Marketing.jpg';

const data = [
  {
    image: img1,
    title: "Mechanical Engineering",
    link: "/snowcsc"
  },
  {
    image: img5,
    title: "Information Technology",
    link: "/Specialty"
  },
  {
    image: img9,
    title: "Digital Marketing",
    link: "/Outdoor"
  }
];

const InteractiveCardRows = () => {
  return (
    <div className="card-wrapper">
      <p style={{fontSize:'54px',fontWeight:'bold',color:'#025261'}}>
        Our <span style={{color:'gold'}}> Services</span>
      </p>
      
      <div className="card-row">
        {data.map((item, idx) => (
          <div className="main-card" key={idx}>
            <img src={item.image} alt={item.title} />
            <div className="main-content">
              <h3>{item.title}</h3>
              <a href={item.link} className="view-more-btn">View More</a>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .card-wrapper {
          padding: 0px 20px;
          margin: auto;
          display: flex;
          flex-direction: column;
          gap: 40px;
          background-color:#ffffff;
        }

        .card-row {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
          margin-top: -48px;
        }

        .main-card {
          position: relative;
          width: 385px;
          height: 356px;
          cursor: pointer;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }

        .main-card img {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 0;
        }

        .main-content {
          position: relative;
          z-index: 1;
          background-color: #025261;
          color: white;
          text-align: center;
          padding: 20px;
        }

        .main-content h3 {
          margin-bottom: 10px;
          font-size: 24px;
          font-weight: bold;
          color: azure;
        }

        .view-more-btn {
          display: inline-block;
          padding: 8px 16px;
          background-color: #ffbe64;
          color: #18374e;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
          text-decoration: none;
        }

        @media (max-width: 768px) {
          .main-card {
            width: 90%;
          }

          .card-row {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
};

export default InteractiveCardRows;
