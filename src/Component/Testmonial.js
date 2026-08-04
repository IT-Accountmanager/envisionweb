








// import React from 'react';
// import OwlCarousel from 'react-owl-carousel'; // Import OwlCarousel
// import image1 from '../img/aaaservices/n.webp'; 
// import image2 from '../img/aaaservices/n.webp'; 
// import image3 from '../img/aaaservices/n.webp';
// import { FaLinkedin, FaQuoteLeft } from 'react-icons/fa'; 
// import 'owl.carousel/dist/assets/owl.carousel.css'; // Import OwlCarousel styles
// import 'owl.carousel/dist/assets/owl.theme.default.css'; // Import OwlCarousel theme styles

// const Testimonial = () => {
//   const testimonials = [
//     {
//       image: image1,
//       text: "As a trainer with 6 years of expertise in Virtual Robotics, my passion lies in bridging the gap between theoretical concepts and practical applications. My career has focused on developing robotic simulations, programming, and integrating advanced tools to design intelligent  ",
//       name: "G. Lokesh",
//       designation: "Automation Training Specialist",
//       linkedin: "https://www.linkedin.com/in/md-ghouse",
//     },
//     {
//       image: image2,
//       text: "As a trainer with 6 years of expertise in Virtual Robotics, my passion lies in bridging the gap between theoretical concepts and practical applications. My career has focused on developing robotic simulations, programming, and integrating advanced tools to design intelligent",
//       name: "Riyaz Uddin",
//       designation: "Subject Matter Expert",
//       linkedin: "https://www.linkedin.com/in/saritha-komandla",
//     },
//     {
//       image: image3,
//       text: "As a trainer with 6 years of expertise in Virtual Robotics, my passion lies in bridging the gap between theoretical concepts and practical applications. My career has focused on developing robotic simulations, programming, and integrating advanced tools to design intelligent",
//       name: "MD. Ghouse",
//       designation: "Technical Trainer",
//       linkedin: "https://www.linkedin.com/in/thirumal-rao",
//     },
//   ];

//   const options = {
//     className: "owl-theme",
//     loop: true,
//     margin: 20,
//     nav: false, // Disable navigation arrows
//     autoplay: true, // Enable autoplay
//     autoplayTimeout: 3000, // Set autoplay interval (3 seconds)
//     autoplayHoverPause: true, // Pause on hover
//     dots: false, // Disable dots pagination
//     responsive: {
//       0: {
//         items: 1, // Show 1 card on mobile
//       },
//       600: {
//         items: 2, // Show 2 cards on tablets
//       },
//       1000: {
//         items: 3, // Show 3 cards on desktops
//       },
//     },
//   };

//   return (
//     <div style={{
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       height: '100vh',
//       padding: '0 20px', // Add padding on left and right
//     }}>
//       <div style={{
//         width: '100%',
//         maxWidth: '1200px',
//         maxHeight:'800px', // Limit the maximum width of the container
//         textAlign: 'center',
//         paddingTop: '60px',
//         marginTop: '-50px',
//       }}>
//         <h1 style={{
//           fontFamily: 'Roboto',
//           fontWeight: 'bold',
//           fontSize: '54px',
//           marginBottom: '40px',
//         }}>
//           <span style={{ color: '#025261' }}>What Our</span>{' '}
//           <span style={{ color: 'gold' }}>Trainers Say</span>
//         </h1>

//         {/* Owl Carousel */}
//         <OwlCarousel {...options}>
//           {testimonials.map((testimonial, index) => (
//             <div key={index} className="testimonial-item" style={{
//               textAlign: 'center',
//               padding: '20px',
//               border: '2px solid rgb(14 127 157)',
//               borderRadius: '10px',
//               boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
//               height: '100%',
           
//               //  marginTop: '61px',
               
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center',
//               justifyContent: 'center',
//                backgroundColor:'#025261',
//               marginBottom: '40px',
//               marginTop:'100px', // Reduced margin to avoid excessive space
//             }}>
//               <div style={{ position: 'relative' }}>
//                 <FaQuoteLeft style={{ position: 'absolute', top: '40px', left: '128px', color: 'gold', fontSize: '20px' }} />
//                 <img
//                   src={testimonial.image}
//                   alt={testimonial.name}
//                   style={{
//                     width: '130px',
//                     height: '130px',
//                     borderRadius: '50%',
//                     border: '2px solid gold',
//                     position: 'absolute',
//                     top: '-117px', 
//                     left: '50%',
//                     transform: 'translateX(-50%)',
//                     marginBottom: '10px',
//                   }}
//                 />
//                 <FaQuoteLeft style={{ position: 'absolute', top: '40px', right: '128px', color: 'gold', fontSize: '20px' }} />
//               </div>

//               <p style={{
//                 fontSize: '14px',
//                 color: 'gold',
//                 lineHeight: '1.6',
//                 marginBottom: '15px',
               
//                 marginTop: '90px',
//               }}>
//                 {testimonial.text}
//               </p>

//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 marginTop: '10px',
//               }}>
//                 <a href={testimonial.linkedin} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
//                   <FaLinkedin style={{ fontSize: '20px', color: 'gold', marginRight: '8px' }} />
//                 </a>
//                 <span style={{
//                   display: 'inline-block',
//                   padding: '10px 15px',
//                   fontSize: '18px',
//                   fontWeight: 'bold',
//                   color: '#029aa0',
//                   backgroundColor: 'gold',
//                   borderRadius: '50px',
//                 }}>
//                   {testimonial.name}
//                 </span>
//               </div>

//               {/* <p style={{
//                 fontSize: '25px',
//                 color: '#888',
//                 marginTop: '10px',
//                 fontFamily: 'Roboto',
//               }}>
//                 {testimonial.designation}
//               </p> */}
//             </div>
//           ))}
//         </OwlCarousel>
//       </div>
//     </div>
//   );
// };

// export default Testimonial;



import React, { useEffect, useState } from 'react';
import bannerImage from "../img/aaaservices/it1.jpg"; 
import InfoIt from './InfoIt';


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
                        <span className="blue">Information Technology </span><span>Solutions</span>
                    </h1>
                    <p className="banner-subheading">
                    It’s a broad term encompassing a range of services that bridge the gap between the business world and the ever-evolving realm of technology. Our comprehensive suite of IT solutions is tailored to your specific needs to achieve your strategic goals and unlock new opportunities for your business. We leverage our expertise in engineering, software development, and system
                    </p>
                    <button onClick={handleOpenForm}>Book Your Free Trial Class now →</button>
                </div>

                {showForm && (
                    <div className="overlay">
                        <div className="modal">
                            <h3>Welcome to Envision Group</h3>
                            <input type="text" placeholder="Name" />
                            <input type="email" placeholder="Email" />
                            <input type="tel" placeholder="Mobile" />
                            <button className="submit-button">Submit</button>
                            <button onClick={handleCloseForm} className="close-button">X</button>
                        </div>
                    </div>
                )}
            </div>
            <InfoIt/>
           
           
        </>
    );
};

export default Banner;