

import React from "react";
import Slider from "react-slick";
import residentialImg from "../img/banner/DALL·E 2024-11-23 16.43.05 - A banner image featuring a bright red modern truck in a shipping yard, surrounded by colorful cargo containers and cranes in the background. Include t.webp";
import cmImg from "../img/aaaservices/TRUCK3.avif";
import hospitalityImg from "../img/aaaservices/motor2.jpg";
import sshImg from "../img/aaaservices/TRUCKS.webp";
import specialtyImg from "../img/Untitled-6.jpg";
import galleryImg6 from "../img/ssh-img.png";
import galleryImg7 from "../img/image-7.jpg";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const  GallerySlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          dots: true,
          arrows: false,
        }
      }
    ]
  };



  return (
    <section style={{ marginTop: "5px", backgroundColor: "#dae2e3" }} className="home-none-related-img">
      <div className="container-fluid" style={{ padding: "0px", overflow: "hidden" }}>
        <div className="row">
          <div className="col-lg-12">
            <Slider {...settings}>
              <div className="item">
                <img
                  src={residentialImg}
                  alt="Residential Interiors"
                  style={{ height: "600px", width: "100%" }}
                />
              </div>
              <div className="item">
                <img
                  src={cmImg}
                  alt="Commercial Interiors"
                  style={{ height: "600px", width: "100%" }}
                />
              </div>
              <div className="item">
                <img
                  src={hospitalityImg}
                  alt="Hospitality Interiors"
                  style={{ height: "600px", width: "100%" }}
                />
              </div>
              <div className="item">
                <img
                  src={sshImg}
                  alt="SSH Interiors"
                  style={{ height: "600px", width: "100%" }}
                />
              </div>

            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySlider;



// imported code the reported code also not gathered 
// import React from "react";
// import Slider from "react-slick";
// import residentialImg from "../img/banner/DALL·E 2024-11-23 16.43.05 - A banner image featuring a bright red modern truck in a shipping yard, surrounded by colorful cargo containers and cranes in the background. Include t.webp";
// import cmImg from "../img/aaaservices/TRUCK3.avif";
// import hospitalityImg from "../img/aaaservices/motor2.jpg";
// import sshImg from "../img/aaaservices/TRUCKS.webp";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const GallerySlider = () => {
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     pauseOnHover: true,
//     arrows: false,
//     responsive: [
//       {
//         breakpoint: 768,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//           dots: true,
//           arrows: false,
//         },
//       },
//     ],
//   };

//   return (
//     <>
//       <style>{`
//         @media (max-width: 768px) {
//           .home-none-related-img img {
//             height: auto !important;
//             max-height: 400px;
//             object-fit: cover;
//           }
//           .container-fluid {
//             padding: 0 !important;
//           }
//         }
//       `}</style>
//       <section style={{ marginTop: "5px", backgroundColor: "#dae2e3" }} className="home-none-related-img">
//         <div className="container-fluid" style={{ padding: "0px", overflow: "hidden" }}>
//           <div className="row">
//             <div className="col-lg-12">
//               <Slider {...settings}>
//                 <div className="item">
//                   <img src={residentialImg} alt="Residential Interiors" style={{ height: "600px", width: "100%" }} />
//                 </div>
//                 <div className="item">
//                   <img src={cmImg} alt="Commercial Interiors" style={{ height: "600px", width: "100%" }} />
//                 </div>
//                 <div className="item">
//                   <img src={hospitalityImg} alt="Hospitality Interiors" style={{ height: "600px", width: "100%" }} />
//                 </div>
//                 <div className="item">
//                   <img src={sshImg} alt="SSH Interiors" style={{ height: "600px", width: "100%" }} />
//                 </div>
//               </Slider>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default GallerySlider;
