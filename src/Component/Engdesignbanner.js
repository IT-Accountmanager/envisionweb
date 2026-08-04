// import React from "react";

// const Engdesignbanner = () => {
//   const bannerStyles = {
//     marginTop:"60px",
//     width: "100%",
//     height: "90vh", 
//     backgroundImage: "url('/image/engdesignsol.jpeg')",  
//     backgroundSize: "cover",
//     backgroundPosition: "center center",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     textAlign: "center",
//     color: "white",
//     position: "relative",
//     overflow: "hidden",
//   };

//   const contentStyles = {
//     maxWidth: "90%",
//     padding: "0 20px",  
//   };

//   const headingStyles = {
//     fontSize: "4rem",  
//     margin: 0,
//     lineHeight: 1.2,
//     fontWeight: "bold",
//   };

//   const paragraphStyles = {
//     fontSize: "1.5rem",  
//     marginTop: "1rem",
//   };

  
//   const mediaQueryStyles = {
//     "@media (max-width: 1200px)": {
//       heading: { fontSize: "3.5rem" },
//       paragraph: { fontSize: "1.3rem" },
//     },
//     "@media (max-width: 768px)": {
//       heading: { fontSize: "2.5rem" },
//       paragraph: { fontSize: "1.2rem" },
//     },
//     "@media (max-width: 480px)": {
//       heading: { fontSize: "2rem" },
//       paragraph: { fontSize: "1rem" },
//     },
//   };

//   return (
//     <div style={bannerStyles}>
//       <div style={contentStyles}>
       
        
//       </div>
//     </div>
//   );
// };

// export default Engdesignbanner;











// import React, { useEffect, useState } from 'react';
// import bannerImage from '../img/aaaservices/mj_11226_4.jpg'; // Replace with your image path

// const Banner = () => {
//   const [animate, setAnimate] = useState(false);

//   useEffect(() => {
//     setAnimate(true);
//   }, []);

//   return (
//     <>
//       <style>{`
//         .banner-container {
//           position: relative;
//           width: 100%;
//           height: 100vh;
//           max-height: 700px;
//           overflow: hidden;
//         }

//         .banner-image {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//         }

//         .banner-overlay {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background-color: rgba(0, 0, 0, 0.5);
//           z-index: 1;
//         }

//         .banner-text {
//           position: absolute;
//           bottom: 30%;
//           left: 5%;
//           color: white;
//           z-index: 2;
//           opacity: 0;
//           transform: translateY(50px);
//           transition: all 1s ease-out;
//           max-width: 700px; /* Optional limit */
//         }

//         .banner-text.animate {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .banner-heading {
//           font-size: 30px;
//           font-weight: 700;
//           margin: 0;
//         }

//         .banner-heading span {
//           color: gold;
//         }

//         .banner-heading .blue {
//           color: white;
//           text-transform: uppercase;
//         }

//         .banner-subheading {
//           font-size: 17px;
//           font-weight: 400;
//           margin-top: 15px;
//           line-height: 1.6;
//           text-align: left;
//           max-width: 600px;
//         }

//         @media screen and (max-width: 768px) {
//           .banner-heading {
//             font-size: 2rem;
//           }
//           .banner-subheading {
//             font-size: 1rem;
//             max-width: 90%;
//           }
//         }

//         @media screen and (max-width: 480px) {
//           .banner-heading {
//             font-size: 1.5rem;
//           }
//           .banner-subheading {
//             font-size: 0.875rem;
//           }
//         }
//       `}</style>

//       <div className="banner-container">
//         <img src={bannerImage} alt="Banner" className="banner-image" />
//         <div className="banner-overlay"></div>
//         <div className={`banner-text ${animate ? 'animate' : ''}`}>
//           <h1 className="banner-heading">
//             <span className="blue">Engineering Design </span><span>SOLUTIONS</span>
//           </h1>
//           <p className="banner-subheading">
//             There is the fascination of watching a figment of the imagination emerge through the aid of science to a plan on paper. 
//             Then it moves to realization in stone or metal or energy. Then it brings jobs and homes to men. 
//             Then it elevates the standards of living and adds to the comforts of life. That is the engineer's high privilege.
//           </p>
//         </div>
        
//       </div>
//     </>
//   );
// };

// export default Banner;



import React, { useEffect, useState } from 'react';
import bannerImage from '../img/aaaservices/mj_11226_4.jpg'; // Update to your image path
 

const Banner = () => {
  const [animate, setAnimate] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleOpenForm = () => setShowForm(true);
  const handleCloseForm = () => setShowForm(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <>
      <style>{`
        .banner-container {
          position: relative;
          width: 100%;
          height: 112vh;
          max-height: 762px;
          overflow: hidden;
        }

        .banner-image {
          width: 100%;
          height: 112vh;
          max-height:762px;
          object-fit: cover;
        }

        .banner-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          z-index: 1;
        }

        .banner-text {
          position: absolute;
          bottom: 20%;
          left: 5%;
          color: white;
          z-index: 2;
          opacity: 0;
          transform: translateY(50px);
          transition: all 1s ease-out;
          max-width: 700px;
        }

        .banner-text.animate {
          opacity: 1;
          transform: translateY(0);
        }

        .banner-heading {
          font-size: 2.5rem;
          font-weight: 700;
          margin: 0;
        }

        .banner-heading .blue {
          color: white;
          text-transform: uppercase;
        }

        .banner-heading span:last-child {
          color: gold;
        }

        .banner-subheading {
          font-size: 1.125rem;
          font-weight: 400;
          margin-top: 15px;
          line-height: 1.6;
          text-align: left;
          max-width: 600px;
        }

        .banner-text button {
          margin-top: 20px;
          background-color: #FACC15;
          color: black;
          padding: 12px 24px;
          border-radius: 9999px;
          border: none;
          font-weight: 600;
          cursor: pointer;
        }

        @media screen and (max-width: 768px) {
          .banner-heading {
            font-size: 2rem;
          }

          .banner-subheading {
            font-size: 1rem;
            max-width: 90%;
          }
        }

        @media screen and (max-width: 480px) {
          .banner-heading {
            font-size: 1.5rem;
          }

          .banner-subheading {
            font-size: 0.875rem;
          }
        }

        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .modal {
          background-color: #fff;
          padding: 30px;
          border-radius: 12px;
          width: 90%;
          max-width: 400px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          position: relative;
        }

        .modal h3 {
          margin-bottom: 20px;
          color: rgb(12 133 155);
        }

        .modal input {
          width: 100%;
          padding: 10px;
          margin-bottom: 12px;
          border-radius: 6px;
          border: 1px solid #ccc;
        }

        .modal .submit-button {
          background-color: #FACC15;
          color: #fff;
          padding: 10px;
          border: none;
          border-radius: 6px;
          width: 100%;
          font-weight: bold;
          cursor: pointer;
          margin-top: 10px;
        }

        .modal .close-button {
          position: absolute;
          top: 10px;
          right: 10px;
          background: transparent;
          border: none;
          font-size: 18px;
          cursor: pointer;
        }
      `}</style>

      <div className="banner-container">
        <img src={bannerImage} alt="Banner" className="banner-image" />
        <div className="banner-overlay"></div>
        <div className={`banner-text ${animate ? 'animate' : ''}`}>
          <h1 className="banner-heading">
            <span className="blue">Engineering Design </span><span>Solutions</span>
          </h1>
          <p className="banner-subheading">
            There is the fascination of watching a figment of the imagination emerge through the aid of science to a plan on paper. 
            Then it moves to realization in stone or metal or energy. Then it brings jobs and homes to men. 
            Then it elevates the standards of living and adds to the comforts of life. That is the engineer's high privilege.
          </p>
           
        </div>

        {showForm && (
          <div className="overlay">
            <div className="modal">
              <h3>Welcome to Envision Group</h3>
              <input type="text" placeholder="Name" />
              <input type="email" placeholder="Email" />
              <input type="tel" placeholder="Mobile" />
             
            </div>
          </div>
        )}
      </div>
      
    </>
  );
};

export default Banner;



