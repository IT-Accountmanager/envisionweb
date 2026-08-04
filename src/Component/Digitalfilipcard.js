


import React from "react";
import infoTechImg from "../img/aaaservices/3d.jpg";
import infoTechImg1 from "../img/aaaservices/scanning3d.jpg";
import digitalMediaImg from "../img/aaaservices/plant-eng.jpg";

const FlipCard = ({ title, description, image, link }) => {
  return (
    <div
      className="col"
      onTouchStart={(e) => e.currentTarget.classList.toggle("hover")}
    >
      <a href={link} className="card-link">
        <div className="card-container">
          <div className="front" style={{ backgroundImage: `url(${image})` }}>
            <div className="inner">
              <p className="card-title">{title}</p>
            </div>
          </div>
          <div className="back">
            <div className="inner">
              <p className="card-description">{description}</p>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
};

const FlipCardSection = () => {
  return (
    <section className="fl-wrap">
      <div className="container">
        <div className="items_wrapper">
          <h1 className="section-heading">
            WE <span className="highlight">PROVIDE</span>
          </h1>

          <div className="cols">
            <FlipCard
              title="3D Scanning"
              description="3D Scanning technology offers way to capture the
                            physical world in intricate detail, creating
                            accurate digital representations of objects,
                            environments, and structures. Our 3D scanning
                            services can help you unlock the potential of this
                            technology in various applications.  Utilizing
                            advanced laser scanning technology we capture
                            precise point cloud data, ensuring detailed and
                            accurate representations."
              image={infoTechImg}
              link="/DigitalScanningpage"
            />
            <FlipCard
              title="  Scan To 3D Factory"
              description="Scan to 3D Factory is a comprehensive service that
                          utilizes cutting-edge 3D Scann- scanning technology to
                          transform your physical factory into a digital
                          ecosystem, offering numerous benefits for improved
                          efficiency, productivity, and informed
                          decision-making."
              image={infoTechImg1}
              link="/ThreeDscanningfactory"
            />
            <FlipCard
              title="Building Information Modelling"
              description="Transforming project delivery across industries
                          Building Information Modelling (BIM) goes beyond mere
                          3D modeling, offering a holistic approach to project
                          management throughout the entire lifecycle, from
                          conception to demolition."
              image={digitalMediaImg}
              link="/BulidModlingpage"
            />
          </div>
        </div>
      </div>

      <style>{`
        .fl-wrap {
          background-color: white;
          padding-top: 0;
          padding-bottom: 0;
          margin-top: -30px;
        }

        .container {
          max-width: 1200px;
          margin: auto;
          padding: 0 15px;
        }

        .section-heading {
          font-size: 48px;
          font-weight: 800;
          text-transform: uppercase;
          font-family: 'Poppins', sans-serif;
          text-align: center;
          margin: 30px 0;
        }

        .highlight {
          color: #fac921;
        }

        .cols {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 30px;
        }

        .col {
          flex: 1 1 300px;
          max-width: 350px;
          width: 100%;
        }

        .card-link {
          text-decoration: none;
          color: inherit;
        }

        .card-container {
          perspective: 1000px;
          position: relative;
          width: 100%;
          height: 295px;
        }

        .front, .back {
          width: 100%;
          height: 100%;
          border-radius: 15px;
          backface-visibility: hidden;
          background-size: cover;
          background-position: center;
          transition: transform 0.8s;
          position: absolute;
          top: 0;
          left: 0;
        }

        .front::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          border-radius: 15px;
        }

        .front {
          transform: rotateY(0deg);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .back {
          background: #222;
          color: white;
          transform: rotateY(180deg);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .inner {
          padding: 20px;
          z-index: 1;
          position: relative;
        }

        .card-title {
          color: #fff;
          line-height: 1.5;
          text-align: center;
          font-size: 30px;
          font-weight: 700;
        }

        .card-description {
          color: #fff;
          text-align:left;
        //   padding: 5px;
        font-size:14px;
        }

        .col:hover .front {
          transform: rotateY(-180deg);
        }

        .col:hover .back {
          transform: rotateY(0deg);
        }

        .col.hover .front {
          transform: rotateY(-180deg);
        }

        .col.hover .back {
          transform: rotateY(0deg);
        }

        @media (max-width: 992px) {
          .cols {
            gap: 20px;
          }
        }

        @media (max-width: 768px) {
          .cols {
            flex-direction: column;
            align-items: center;
          }

          .section-heading {
            font-size: 28px;
          }

          .card-container {
            height: 370px;
          }

          .card-title {
            font-size: 1.1rem;
          }

          .card-description {
            font-size: 13px;
          }
        }

        @media (max-width: 480px) {
          .card-container {
            height: 307px;
          }

          .card-title {
            font-size: 0.95rem;
          }

          .card-description {
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  );
};

export default FlipCardSection;


