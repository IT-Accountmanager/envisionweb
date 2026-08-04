import React from "react";
import Slider from "react-slick";
import residentialImg from "../img/logisticsimages/image (2).jpg";
import cmImg from "../img/logisticsimages/serivces/image (9) 1.png";
import hospitalityImg from "../img/logisticsimages/importandexportimges/image (13).png";
import sshImg from "../img/logisticsimages/serivces/importandexportimg.jpg";
import specialtyImg from "../img/logisticsimages/serivces/image (10) 1.png";
import galleryImg6 from "../img/logisticsimages/image (6).jpg";
import galleryImg7 from "../img/logisticsimages/importandexportimges/image (11).png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const GallerySlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
        },
      },
    ],
  };

  return (
    <section style={{ marginTop: "5px", backgroundColor: "#dae2e3" }}>
      <div className="container-fluid" style={{ padding: "0px", overflow: "hidden" }}>
        <div className="row">
          <div className="col-12">
            <Slider {...settings}>
              <div className="item">
                <img src={residentialImg} alt="Residential Interiors" style={{ height: "700px", width: "100%" }} />
              </div>
              <div className="item">
                <img src={cmImg} alt="Commercial Interiors" style={{ height: "700px", width: "100%" }} />
              </div>
              <div className="item">
                <img src={hospitalityImg} alt="Hospitality Interiors" style={{ height: "700px", width: "100%" }} />
              </div>
              <div className="item">
                <img src={sshImg} alt="SSH Interiors" style={{ height: "700px", width: "100%" }} />
              </div>
              <div className="item">
                <img src={specialtyImg} alt="Specialty Interiors" style={{ height: "700px", width: "100%" }} />
              </div>
              <div className="item">
                <img src={galleryImg6} alt="Gallery Image 6" style={{ height: "700px", width: "100%" }} />
              </div>
              <div className="item">
                <img src={galleryImg7} alt="Gallery Image 7" style={{ height: "700px", width: "100%" }} />
              </div>
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySlider;
