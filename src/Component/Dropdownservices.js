// import React, { useEffect } from "react";
// import productImage from "./serv.jpg"; 

// const Footer = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .footer-container {
//         display: flex;
//         flex-wrap: wrap;
//         justify-content: space-between;
//         padding: 40px 30px;
//         background-color: rgb(2, 82, 97);
//         margin-top:-9px;
//         width: 90%;
//         box-sizing: border-box;
//       }

//       .footer-column {
//         flex: 1 1 240px;
//         margin-bottom: 30px;
//       }

//       .footer-title {
//         font-weight: bold;
//         font-size: 18px;
//         margin-bottom: 16px;
//         color: white;
//       }

//       .footer-link {
//         display: block;
//         color: gold;
//         text-decoration: none;
//         margin-bottom: 10px;
//         font-size: 15px;
//       }

//       .footer-link:hover {
//         color: white;
//         text-decoration: underline;
//       }

//       .product-section {
//         flex: 1 1 300px;
//         max-height: 400px;
//         display: flex;
//         flex-direction: column;
//         align-items: center;
//         text-align: center;
//         background-color: #fff;
//         padding: 20px;
//         border-radius: 8px;
//         box-shadow: 0 0 10px rgba(0,0,0,0.05);
//       }

//       .product-image {
//         max-width: 100%;
//         height: auto;
//         max-height: 240px;
//         object-fit: contain;
//         border-radius: 10px;
//         margin-bottom: 10px;
//       }

//       .product-heading {
//         font-weight: 600;
//         font-size: 17px;
//         margin-bottom: 6px;
//         color: white;
//       }

//       .product-description {
//         font-size: 14px;
//         color: black;
//         margin-bottom: 8px;
//       }

//       .view-more {
//         color: teal;
//         text-decoration: underline;
//         font-size: 14px;
//       }

//       .footer-social {
//         display: flex;
//         gap: 18px;
//         margin-top: 30px;
//         font-size: 20px;
//       }

//       .footer-bottom {
//         width: 100%;
//         text-align: center;
//         font-size: 14px;
//         margin-top: 40px;
//         padding-top: 20px;
//         border-top: 1px solid #ddd;
//       }

//       @media (max-width: 768px) {
//         .footer-container {
//           flex-direction: column;
//         }

//         .product-section {
//           width: 100%;
//         }

//         .footer-social {
//           justify-content: center;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   const services = [
//     "AI/ML Model Development", "NLP Solutions", "Computer Vision",
//     "Data Engineering and Analytics", "Predictive Maintenance",
//     "Custom AI Solutions", "AI Consulting and Training", "AI-Powered SaaS Products",
    
//   ];

//   const fields = [
//     "AI maintenance&Support", "Mobile app Development", "AI Powered Cyber Security", "Voice &Speech Processing","   Web Development", "AI Driven SEO Services"
//   ];

 
//   return (
//     <footer className="footer-container">
//       <div className="footer-column">
//         <div className="footer-title"></div>
//         {services.map((service, idx) => (
//           <a key={idx} className="footer-link" href="#">{service}</a>
//         ))}
//       </div>

//       <div className="footer-column">
//         <div className="footer-title">    </div>
//         {fields.map((field, idx) => (
//           <a key={idx} className="footer-link" href="#">{field}</a>
//         ))}
      
//       </div>

//       <div className="product-section">
//         <img
//           src={productImage}
//           alt="Product"
//           className="product-image"
//         />
//         <div className="product-heading">Our product hits</div>
//         <div className="product-description">
//           Our new best IT product of the year 2023.
//         </div>
//         <a className="view-more" href="#">View more</a>
//       </div>

//       <div className="footer-bottom">
//         Looking for new career? <a href="#" className="view-more">We're hiring</a>
//       </div>
//     </footer>
//   );
// };

// export default Footer;




import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const [activeItem, setActiveItem] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .footer-container {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        padding: 40px 30px;
        background-color: rgb(2, 82, 97);
        margin-top:-9px;
        width: 90%;
        box-sizing: border-box;
      }

      .footer-column {
        flex: 1 1 240px;
        margin-bottom: 30px;
      }

      .footer-title {
        font-weight: bold;
        font-size: 18px;
        margin-bottom: 16px;
        color: white;
      }

      .footer-link {
        display: block;
        color: gold;
        text-decoration: none;
        margin-bottom: 10px;
        font-size: 15px;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .footer-link:hover {
        color: white;
        text-decoration: underline;
      }

      .product-section {
        flex: 1 1 300px;
        max-height: 400px;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        background-color: #fff;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 0 10px rgba(0,0,0,0.05);
        transition: opacity 0.5s ease, transform 0.5s ease;
      }

      .product-section.closing {
        opacity: 0;
        transform: translateY(20px);
      }

      .product-image {
        max-width: 100%;
        height: auto;
        max-height: 240px;
        object-fit: contain;
        border-radius: 10px;
        margin-bottom: 10px;
        transition: opacity 0.3s ease;
      }

      .product-heading {
        font-weight: 600;
        font-size: 17px;
        margin-bottom: 6px;
        color: rgb(2, 82, 97);
      }

      .product-description {
        font-size: 14px;
        color: black;
        margin-bottom: 8px;
      }

      .view-more {
        color: teal;
        text-decoration: underline;
        font-size: 14px;
        cursor: pointer;
      }

      .footer-bottom {
        width: 100%;
        text-align: center;
        font-size: 14px;
        margin-top: 40px;
        padding-top: 20px;
        border-top: 1px solid rgba(255,255,255,0.1);
        color: white;
      }

      .footer-bottom a {
        color: gold;
        text-decoration: none;
      }

      @media (max-width: 768px) {
        .footer-container {
          flex-direction: column;
        }

        .product-section {
          width: 100%;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Service data with paths and images
  const services = [
    { 
      name: "AI/ML Model Development", 
      path: "/aimlmodel", 
      image: "/image/ai-ml-model.jpg" 
    },
    { 
      name: "NLP Solutions", 
      path: "/nlp", 
      image: "/image/nlpbanimg.webp" 
    },
    { 
      name: "Mobile Automation Solutions", 
      path: "/computer-vision", 
      image: "/images/computer-vision.jpg" 
    },
    { 
      name: "ERP Platform Solutions", 
      path: "/data-analytics", 
      image: "/images/data-analytics.jpg" 
    },
    { 
      name: "Predictive Maintenance", 
      path: "/predictive-maintenance", 
      image: "/images/predictive.jpg" 
    },
    { 
      name: "Custom AI Solutions", 
      path: "/custom-ai", 
      image: "/images/custom-ai.jpg" 
    },
    { 
      name: "AI Consulting and Training", 
      path: "/ai-consulting", 
      image: "/images/consulting.jpg" 
    },
    { 
      name: "AI-Powered SaaS Products", 
      path: "/ai-saas", 
      image: "/images/saas.jpg" 
    },
  ];

  // Field data with paths and images
  const fields = [
    { 
      name: "AI maintenance&Support", 
      path: "/ai-maintenance", 
      image: "/images/maintenance.jpg" 
    },
    { 
      name: "Mobile app Development", 
      path: "/nlp", 
      image: "/images/mobile-app.jpg" 
    },
    { 
      name: "AI Powered Cyber Security", 
      path: "/ai-cybersecurity", 
      image: "/images/cyber-security.jpg" 
    },
    { 
      name: "Voice &Speech Processing", 
      path: "/voice-processing", 
      image: "/images/voice-processing.jpg" 
    },
    { 
      name: "Web Development", 
      path: "/web-development", 
      image: "/images/web-dev.jpg" 
    },
    { 
      name: "Multimedia Solutions", 
      path: "/ai-seo", 
      image: "/images/seo.jpg" 
    }
  ];

  const handleItemClick = (item) => {
    if (activeItem && activeItem.path === item.path) return;
    
    if (activeItem) {
      setIsClosing(true);
      setTimeout(() => {
        setActiveItem(item);
        setIsClosing(false);
      }, 500);
    } else {
      setActiveItem(item);
    }
  };

  return (
    <footer className="footer-container">
      <div className="footer-column">
        <div className="footer-title"></div>
        {services.map((service, idx) => (
          <Link
            key={idx}
            to={service.path}
            className="footer-link"
            onClick={() => handleItemClick(service)}
          >
            {service.name}
          </Link>
        ))}
      </div>

      <div className="footer-column">
        <div className="footer-title"></div>
        {fields.map((field, idx) => (
          <Link
            key={idx}
            to={field.path}
            className="footer-link"
            onClick={() => handleItemClick(field)}
          >
            {field.name}
          </Link>
        ))}
      </div>

      <div className={`product-section ${isClosing ? 'closing' : ''}`}>
        {activeItem ? (
          <>
            <img
              src={activeItem.image}
              alt={activeItem.name}
              className="product-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/images/default-service.jpg";
              }}
            />
            <div className="product-heading">{activeItem.name}</div>
            <div className="product-description">
              Click to learn more about this service
            </div>
            <Link to={activeItem.path} className="view-more">View details</Link>
          </>
        ) : (
          <>
            <img
              src="/images/default-service.jpg"
              alt="Our Services"
              className="product-image"
            />
            <div className="product-heading"></div>
            <div className="product-description">
              Select a service to view details
            </div>
            <div className="view-more">Browse all services</div>
          </>
        )}
      </div>

      <div className="footer-bottom">
        Looking for new career? <Link to="/careers">We're hiring</Link>
      </div>
    </footer>
  );
};

export default Footer;