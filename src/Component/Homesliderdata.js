



// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import PersonImage from "../img/aaaservices/Untitled design (2).png";
// import QRImage from "../img/aaaservices/scnner.jpg";

// const BusinessPromo = () => {
//   const [showPopup, setShowPopup] = useState(false);
//   const togglePopup = () => setShowPopup(!showPopup);

//   return (
//     <>
//       <style>{`
//         .promo-container {
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   background-color: rgb(24 55 78);
//   padding-top: -5px;
//   padding-bottom: 1px;
//   padding-left: 30px;   /* Optional: adjust as needed */
//   padding-right: 30px;  /* Optional: adjust as needed */
//   flex-wrap: wrap;
//   margin-top: 30px;
// }


//         .image-side {
//           max-width: 45%;
//         }

//         .promo-image {
//   width: 100%;
//   height: 557px;
//   /* border-radius: 10px; */
// }

//         .right-content {
//           max-width: 50%;
//           display: flex;
//           flex-direction: column;
//           gap: 10px;
//           margin-top:-24px;
//         }

//         .large-box {
//           background-color: white;
//           padding: 30px;
//           border-radius: 0px 30px;
//           color: #2a0947;

//         }

//         .large-title {
//           font-size: 26px;
//           font-weight: bold;
//         }

//         .large-subtitle {
//           font-size: 18px;
//           margin-top: 10px;
//           font-family: math;
//         }

//         .downloadBtn {
//           margin-top: 20px;
//           background-color: #ffe124;
//           color: #2a0947;
//           padding: 12px 25px;
//           font-size: 18px;
//           border: none;
//           border-radius: 8px;
//           cursor: pointer;
//           font-weight: bold;
//         }

//         .popupOverlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: rgba(0, 0, 0, 0.6);
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           z-index: 1000;
//         }

//         .popupInner {
//           background: white;
//           padding: 30px;
//           border-radius: 10px;
//           text-align: center;
//           max-width: 400px;
//           position: relative;
//         }

//         .closeBtn {
//           position: absolute;
//           top: 10px;
//           right: 15px;
//           background: none;
//           border: none;
//           font-size: 20px;
//           cursor: pointer;
//         }
//           .rotating-image {
//   animation: rotate360 10s linear infinite;
// }

//         .scannerImg {
//           width: 200px;
//           margin-bottom: 15px;
//         }

//         @media (max-width: 768px) {
//           .promo-container {
//             flex-direction: column-reverse;
//             padding: 30px 20px;
//           }

// //           .image-side, .right-content {
// //             max-width: 100%;
// //           }
// //             @keyframes rotate360 {
// //   from {
// //     transform: rotate(0deg);
// //   }
// //   to {
// //     transform: rotate(360deg);
// //   }
// // }

// .rotating-image {
//   animation: rotate360 10s linear infinite;
// }
//         }
//       `}</style>

//       {/* <div
//         style={{
//           textAlign: "center",
//           marginTop: "30px",
//           backgroundColor: "#2a0947",
//         }}
//       >
//         <h1
//           className="whylovemaamaas"
//           style={{
//             fontSize: "50px",
//             fontFamily: "Lato, sans-serif",
//             fontWeight: "bold",
//             color: "white",
//           }}
//         >
//           Why You’ll Love <span style={{ color: "#ffe124" }}>Maamaas</span>
//         </h1>
//       </div> */}

//       <div className="promo-container">
//         {/* Left Image Section */}
//         <div
//           className="image-side"
//           initial={{ opacity: 0, x: 50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1 }}
//         >
//          <img
//   src={PersonImage}
//   alt="Promotional"
//   className="promo-image rotating-image miison-vision-image"
// />
//         </div>

//         {/* Right Side Boxes */}
//         <motion.div
//           className="right-content miision-vision"
//           initial={{ opacity: 0, x: -50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1 }}
//         >
//           <div className="large-box">
//             <div className="large-title">🎯 Our Mission</div>
//             <div className="large-subtitle">At Envision Business Hub, our mission is to deliver outstanding, hygienic, and flavorful food experiences across dine-in, takeaway, delivery, and catering services. We are committed to innovation, authenticity, and exceeding customer expectations at every stage, creating memorable moments through quality and care.

// </div>
//           </div>

//           <div className="large-box">
//             <div className="large-title">🌟 Our Vision</div>
//             <div className="large-subtitle">To become a leading culinary brand recognized for quality, trust, and creativity—expanding At Envision Business Hub, we envision a future where businesses and communities flourish through seamless access to inspiring workspaces, advanced technology, and premium services, setting new benchmarks in quality, innovation, and customer satisfaction..</div>
//           </div>

//           {/* <div style={{ textAlign: "center" }}>
//             <button className="downloadBtn" onClick={togglePopup}>
//               Download App
//             </button>
//           </div> */}

//           {showPopup && (
//             <div className="popupOverlay">
//               <div className="popupInner">
//                 <button className="closeBtn" onClick={togglePopup}>×</button>
//                 <img src={QRImage} alt="QR Code Scanner" className="scannerImg" />
//                 <p style={{ color: "black" }}>Scan the QR code to download the Maamaas App!</p>
//               </div>
//             </div>
//           )}
//         </motion.div>
//       </div>
//     </>
//   );
// };

// export default BusinessPromo;


// import React from "react";
// import logoMain from '../img/aaaservices/MAAMAAS_LOGO_V1-01[1].png';
// import hotelRoomImg1 from "../img/aaaservices/home6.jpg";
// import hotelRoomImg2 from "../img/aaaservices/co-working-space.jpg";
// import hotelRoomImg3 from "../img/aaaservices/future-of-laptop-rental.png";
// import hotelRoomImg4 from "../img/aaaservices/desktop-rental-services-500x500.webp";
// import bannerImg from "../img/aaaservices/BANNER_V6-01[1].jpg";

// const cardData = [
//   {
//     image: hotelRoomImg1,

//     description: "Unlock productivity with our fully-equipped co-working spaces designed for collaboration and growth.",
//     bookingLink: "https://iiautomate.com/",
//   },
//   {
//     image: hotelRoomImg2,

//     description: "Elevate your business presence with our premium commercial spaces tailored for modern enterprises.",
//     bookingLink: "https://maamaas.com/",
//   },
//   {
//     image: hotelRoomImg3,

//     description: "Access seamless digital experiences with our tech-ready setups for mobile professionals.",
//     bookingLink: "https://maamaas.com/",
//   },

// ];

// const styles = {
//   topText: {
//     textAlign: 'center',
//     marginBottom: '40px',
//     marginTop: '38px'
//   },

//   topH2: {
//     fontSize: '54px',
//     marginBottom: '10px',
//     fontWeight: 'bold',
//     color: '#ffbe64',
//   },
//   topP: {
//     fontSize: '54px',
//     fontWeight: 'bold',
//     color: 'white',
//     marginTop:'-58px'
//   },
// }

// const HotelFacilities = () => {
//   return (
//     <section id="what-we-do">
//       <div className="main-container">
//         <div className="logo-container">

//           <div style={styles.topText}>

//             <p className='mainbnner-maamaas' style={styles.topP}>
//               <span style={{ color: 'white' }}>Our </span>
//               <span style={{ color: '#ffbe64' }}>Produts</span>
//             </p>

//           </div>

//         </div>

//         <div className="cards-containersss">

//           {cardData.map((card, index) => (
//             <div className="cardss" key={index}>
//               <div className="image-container">
//                 <img src={card.image} alt={`Hotel ${index + 1}`} />

//               </div>

//               <div className="description">

//                 <p>{card.description}</p>

//               </div>

//               <a
//                 href={card.bookingLink}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="book-now-btn"
//               >
//                 Explore Now
//               </a>
//               <div className="location-overlay">{card.location}</div>
//             </div>
//           ))}
//         </div>

//         <style>{`
//           .main-container {
//             // background: url(${bannerImg}) no-repeat center top;

//             background-color:#04889c;
//             background-size: cover;
//             font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//             color: #fff;
//             text-align: center;
//             padding: 20px;
//           }

//           .logo-container img {
//             max-width: 511px;
//             width: 114%;
//             height: 346px;
//           }
//             .title-text {
//   font-size: 48px;
//   font-weight: bold;
//   color: white;
//   font-family: 'Inknut Antiqua', serif; /* Optional: 'Inknut Antiqua' gives a bold classic look */
// }

//           .cards-containersss{
//             display: flex;
//             justify-content: center;
//             flex-wrap: wrap;
//             gap: 20px;
//             padding: 20px 0;
//             margin-top:-50px
//           }

//           .cardss {
//             background: #fff;
//             border-radius: 20px;
//             width: 303px;
//             display: flex;
//             flex-direction: column;
//             align-items: center;
//             overflow: hidden;
//             padding: 20px 10px;
//             color: #000;
//             position: relative;
//             box-shadow: 0 4px 12px rgba(0,0,0,0.15);
//           }

//           .image-container {
//             position: relative;
//             width: 100%;
//             height: 180px;
//           }

//           .image-container img {
//             width: 100%;
//             height: 110%;
//             object-fit: cover;
//             border-radius: 12px;
//           }





//           .description {
//             padding: 10px 0;
//             font-size: 14px;
//             text-align: center;
//             min-height: 60px;
//             font-wiget:bold;
//             font-family:roboto;
//             margin-top:12px;
//           }

//           .book-now-btn {
//             margin-top: auto;
//             padding: 8px 16px;
//             background: #18374e;
//             color: white;
//             border: none;
//             border-radius: 8px;
//             font-size: 14px;
//             font-weight: bold;
//             cursor: pointer;
//             transition: background-color 0.3s ease;
//             text-decoration: none;

//           }

//           .book-now-btn:hover {
//             background-color:#ffbe64;
//             color: white;
//           }


//           @media (max-width: 768px) {
//             .cardss {
//               width: 100%;
//             }

//             .logo-container img {
//               width: 100%;
//               height: auto;
//             }
//           }
//         `}</style>
//       </div>
//     </section>
//   );
// };

// export default HotelFacilities;


// import React from "react";
// import logo1 from '../img/aaaservices/LogoIIAHead.png';
// import logo2 from '../img/aaaservices/MAAMAAS_LOGO_V1-01[1].png';
// import logo3 from '../img/aaaservices/Picture2.png';

// import hotelRoomImg1 from "../img/aaaservices/me.webp";
// import hotelRoomImg2 from "../img/aaaservices/laf.jpg";
// import hotelRoomImg3 from "../img/aaaservices/Business-la-gi-2.jpg";

// const cardData = [
//   {
//     image: hotelRoomImg1,
//     location: "DINE IN",
//     bookingLink: "https://iiautomate.com/",
//     logo: logo1,
//     description: " IIA – International Institute of Automate Empowering futures through cutting-edge skill development, IIAis a premier institute focused on automation,"
//   },
//   {
//     image: hotelRoomImg2,
//     bookingLink: "https://maamaas.com/",
//     logo: logo2,
//     description: "MAAMAAS – House Kitchen Taste the tradition of home with MAAMAAS House Kitchen — where every meal is crafted with authentic flavors, "
//   },
//   {
//     image: hotelRoomImg3,
//     bookingLink: "https://maamaas.com/",
//     logo: logo3,
//     description: "ENVISION – Business Hub ENVISION Business Hub is a smart space for modern professionals — offering flexible, tech-enabled co-working "
//   },
// ];

// const styles = {
//   topText: {
//     textAlign: 'center',
//     marginBottom: '40px',
//     marginTop: '38px'
//   },
//   topP: {
//     fontSize: '54px',
//     fontWeight: 'bold',
//     marginTop: '-58px'
//   },
// };

// const HotelFacilities = () => {
//   return (
   
//       <div className="main-container">
//         <div className="logo-container">
//           <div style={styles.topText}>
//             <p className='mainbnner-maamaas' style={styles.topP}>
//               <span style={{ color: 'white' }}>Our </span>
//               <span style={{ color: '#ffbe64' }}>Products</span>
//             </p>
//           </div>
//         </div>

//         <div className="cards-containersss">
//           {cardData.map((card, index) => (
//             <div className="cardss" key={index}>
//               <div className="image-container">
//                 <img src={card.image} alt={`Card ${index + 1}`} />
//                 <div className="logo-circle">
//                   <img src={card.logo} alt="Logo" />
//                 </div>
//               </div>

//               <p className="card-description">{card.description}</p>

//               <a
//                 href={card.bookingLink}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="book-now-btn"
//               >
//                 Explore Now
//               </a>
//             </div>
//           ))}
//         </div>

//         <style>{`
//           .main-container {
//             background-color: #025261;
//             font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//             color: #fff;
//             text-align: center;
//             padding: 20px;
//             // margin-top:183px;
//           }

//           .cards-containersss {
//             display: flex;
//             justify-content: center;
//             flex-wrap: wrap;
//             gap: 20px;
//             padding: 20px 0;
//             margin-top: -50px;
//           }

//           .cardss {
//             background: #fff;
//             border-radius: 20px;
//             width: 380px;
//             display: flex;
//             flex-direction: column;
//             align-items: center;
//             overflow: hidden;
//             padding: 0;
//             color: #000;
//             position: relative;
//           }

//           .image-container {
//             position: relative;
//             width: 100%;
//             height: 250px;
//           }

//           .image-container img {
//             width: 100%;
//             height: 100%;
//             object-fit: cover;
//             border-radius: 20px 20px 0 0;
//           }

//           .logo-circle {
//             position: absolute;
//             top: 10px;
//             left: 10px;
//             width: 60px;
//             height: 60px;
//             background: white;
//             border-radius: 50%;
//             overflow: hidden;
//             border: 3px solid #ffbe64;
//             display: flex;
//             justify-content: center;
//             align-items: center;
//           }

//           .logo-circle img {
//             width: 80%;
//             height: 80%;
//             object-fit: contain;
//           }

//           .card-description {
//             font-size: 14px;
//             padding: 10px 15px;
//             text-align: center;
//             font-family: 'Roboto', sans-serif;
//             color: #333;
//           }

//           .book-now-btn {
//             margin: 15px 0;
//             padding: 10px 20px;
//             background:  #025261;
//             color: #ffbe64;
//             border: none;
//             border-radius: 8px;
//             font-size: 16px;
//             font-weight: bold;
//             cursor: pointer;
//             transition: background-color 0.3s ease;
//             text-decoration: none;
//           }

//           .book-now-btn:hover {
//             background-color: #ffbe64;
//             color: #18374e;
//           }

//           @media (max-width: 768px) {
//             .cardss {
//               width: 100%;
//             }
//           }
//         `}</style>
//       </div>
    
//   );
// };

// export default HotelFacilities;




import React from "react";
import logo1 from '../img/aaaservices/LogoIIAHead.png';
import logo2 from '../img/aaaservices/MAAMAAS_LOGO_V1-01[1].png';
import logo3 from '../img/aaaservices/Picture2.png';

import hotelRoomImg1 from "../img/aaaservices/me.webp";
import hotelRoomImg2 from "../img/aaaservices/laf.jpg";
import hotelRoomImg3 from "../img/aaaservices/Business-la-gi-2.jpg";

// ✅ Background image
import bgImage from './Photo-for-article3.png'; // change path if needed

const cardData = [
  {
    image: hotelRoomImg1,
    location: "DINE IN",
    bookingLink: "https://iiautomate.com/",
    logo: logo1,
    description: "IIA – International Institute of Automate Empowering futures through cutting-edge skill development, IIA is a premier institute focused on automation.",
  },
  {
    image: hotelRoomImg2,
    bookingLink: "https://maamaas.com/",
    logo: logo2,
    description: "MAAMAAS – House Kitchen Taste the tradition of home with MAAMAAS House Kitchen — where every meal is crafted with authentic flavors.",
  },
  {
    image: hotelRoomImg3,
    bookingLink: "https://maamaas.com/",
    logo: logo3,
    description: "ENVISION – Business Hub ENVISION Business Hub is a smart space for modern professionals — offering flexible, tech-enabled co-working.",
  },
];

const styles = {
  topText: {
    textAlign: 'center',
    marginBottom: '40px',
    marginTop: '38px'
  },
  topP: {
    fontSize: '54px',
    fontWeight: 'bold',
    marginTop: '-58px'
  },
};

const HotelFacilities = () => {
  return (
    <div
      className="main-container"
      style={{
        backgroundImage: ` url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        fontFamily: `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`,
        color: '#fff',
        textAlign: 'center',
        padding: '20px',
      }}
    >
      <div className="logo-container">
        <div style={styles.topText}>
          <p className='mainbnner-maamaas' style={styles.topP}>
            <span style={{ color: 'white' }}>Our </span>
            <span style={{ color: '#ffbe64' }}>Products</span>
          </p>
        </div>
      </div>

      <div className="cards-containersss">
        {cardData.map((card, index) => (
          <div className="cardss" key={index}>
            <div className="image-container">
              <img src={card.image} alt={`Card ${index + 1}`} />
              <div className="logo-circle">
                <img src={card.logo} alt="Logo" />
              </div>
            </div>

            <p className="card-description">{card.description}</p>

            <a
              href={card.bookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="book-now-btn"
            >
              Explore Now
            </a>
          </div>
        ))}
      </div>

      {/* Internal Styles */}
      <style>{`
        .cards-containersss {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 20px;
          padding: 20px 0;
          margin-top: -50px;
        }

        .cardss {
          background: #fff;
          border-radius: 20px;
          width: 380px;
          display: flex;
          flex-direction: column;
          align-items: center;
          overflow: hidden;
          padding: 0;
          color: #000;
          position: relative;
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }

        .image-container {
          position: relative;
          width: 100%;
          height: 250px;
        }

        .image-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 20px 20px 0 0;
        }

        .logo-circle {
          position: absolute;
          top: 10px;
          left: 10px;
          width: 60px;
          height: 60px;
          background: white;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid #ffbe64;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .logo-circle img {
          width: 80%;
          height: 80%;
          object-fit: contain;
        }

        .card-description {
          font-size: 14px;
          padding: 10px 15px;
          text-align: center;
          font-family: 'Roboto', sans-serif;
          color: #333;
        }

        .book-now-btn {
          margin: 15px 0;
          padding: 10px 20px;
          background: #025261;
          color: #ffbe64;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: background-color 0.3s ease;
          text-decoration: none;
        }

        .book-now-btn:hover {
          background-color: #ffbe64;
          color: #18374e;
        }

        @media (max-width: 768px) {
          .cardss {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default HotelFacilities;
