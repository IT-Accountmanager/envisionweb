import React, { useState } from "react";

const AllvariousCards = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div>
      <style>
        {`
          

          a {
            color: #00e6b8;
          }

          a:hover {
            color: #00b38f;
          }

          div {
            box-sizing: content-box;
          }

          img {
            max-width: 100%;
          }

          h1 {
            line-height: 1em;
          }

          h1 small {
            display: block;
            font-size: 0.5em;
          }

          h2 {
            font-weight: lighter;
            line-height: 30px;
          }

          .container {
            margin: 40px;
            width: calc(100% - 80px);
          }

          .grid {
            display: grid;
            grid-template-columns: repeat(1, 1fr);
          }

          .card {
            height: 500px;
            margin: 0 0 20px;
            position: relative;
          }

          .card .card-image {
            background: #666;
            display: inline-flex;
            overflow: hidden;
            height: 400px;
            width: auto;
            transition: all 0.66s cubic-bezier(1, -0.28, 0.66, 0.48);
            position: relative;
            z-index: 1;
          }

          .card .card-image img {
            height: 400px;
            object-fit: cover;
            transition: all 0.66s cubic-bezier(1, -0.28, 0.66, 0.48);
          }

          .card .card-title {
            background: #0fc;
            box-shadow: 0 1px 1px rgba(0, 0, 0, 0);
            transition: all 0.66s cubic-bezier(1, -0.28, 0.66, 0.48);
            margin: -5px 0 0 -20px;
            padding: 10px 20px 10px 20px;
            position: relative;
          }

          .card .card-title::before {
            position: absolute;
            top: -20px;
            left: 0;
            content: "";
            display: block;
            width: 0;
            height: 0;
            border-style: solid;
            border-width: 0 0 20px 20px;
            border-color: transparent transparent #00b38f transparent;
            transition: all 0.66s cubic-bezier(1, -0.28, 0.66, 0.48);
            z-index: -1;
          }

          .card .card-title::after {
            position: absolute;
            bottom: 0px;
            left: 0;
            content: "";
            display: block;
            width: 0;
            height: 0;
            border-style: solid;
            border-width: 20px 0 20px 20px;
            border-color: #00b38f transparent transparent transparent;
            transition: all 0.66s cubic-bezier(1, -0.28, 0.66, 0.48);
            z-index: -1;
          }

          .card .card-detail {
            background: #00e6b8;
            background: #eee;
            height: auto;
            margin: 0;
            transition: all 0.66s cubic-bezier(1, -0.28, 0.66, 0.48);
          }

          .card .tgl-btn {
            background: #0fc;
            position: absolute;
            cursor: pointer;
            display: block;
            width: 50px;
            height: 50px;
            border-radius: 50px;
            z-index: 99;
            top: 10px;
            right: 10px;
            transition: all 0.66s cubic-bezier(1, -0.28, 0.66, 0.48);
          }

          .card .tgl-btn span {
            background: #000;
            display: block;
            height: 2px;
            width: 50px;
            margin: 20px;
            position: relative;
            transition: all 0.66s cubic-bezier(1, -0.28, 0.66, 0.48);
          }

          .card .tgl-btn span::before,
          .card .tgl-btn span::after {
            content: "";
            background: #000;
            display: block;
            height: 2px;
            width: 50px;
            position: absolute;
            transition: all 0.66s cubic-bezier(1, -0.28, 0.66, 0.48);
          }

          .card .tgl-btn span::before {
            bottom: -10px;
          }

          .card .tgl-btn span::after {
            bottom: -5px;
          }

          .card [type=checkbox] {
            display: none;
          }

          .card [type=checkbox]:checked + .tgl-btn {
            background: transparent;
          }

          .card [type=checkbox]:checked + .tgl-btn span {
            background: #0fc;
            width: 0;
          }

          .card [type=checkbox]:checked + .tgl-btn span::before {
            bottom: -5px;
            width: 25px;
            transform: rotate(45deg);
          }

          .card [type=checkbox]:checked + .tgl-btn span::after {
            bottom: -5px;
            width: 25px;
            transform: rotate(-45deg);
          }

          .card [type=checkbox]:not(:checked) ~ .tgl-view .card-image {
            height: 100%;
            width: 100%;
            margin: 0;
          }

          .card [type=checkbox]:not(:checked) ~ .tgl-view .card-detail {
            opacity: 0;
            overflow: hidden;
            padding: 0;
            min-height: 0;
            max-height: 0;
          }

          .card [type=checkbox]:checked ~ .tgl-view .card-image {
            border-radius: 30px;
            height: 60px;
            width: 60px;
            margin: 10px 0;
          }

          .card [type=checkbox]:checked ~ .tgl-view .card-image img {
            height: 60px;
          }

          .card [type=checkbox]:checked ~ .tgl-view .card-title {
            font-size: 18px;
            line-height: 60px;
            margin-top: -80px;
            margin-left: -10px;
            padding: 10px 10px 10px 80px;
            box-shadow: 0 3px 3px rgba(0, 0, 0, 0.1);
          }

          .card [type=checkbox]:checked ~ .tgl-view .card-title::before {
            top: 0px;
          }

          .card [type=checkbox]:checked ~ .tgl-view .card-title::after {
            bottom: -40px;
          }

          .card [type=checkbox]:checked ~ .tgl-view .card-detail {
            opacity: 1;
            padding: 40px 20px;
            min-height: 290px;
            max-height: 400px;
          }

          @media only screen and (min-width: 500px) {
            .grid {
              margin-left: -20px;
              margin-right: -20px;
              grid-template-columns: repeat(2, 1fr);
            }

            .card {
              margin: 20px;
            }
          }

          @media only screen and (min-width: 900px) {
            .container {
              margin: 80px auto;
              max-width: 1200px;
              width: calc(100% - 160px);
            }

            .grid {
              grid-template-columns: repeat(3, 1fr);
            }
          }
        `}
      </style>

      <div className="container">
        <h1>Responsive and animated cards</h1>

        <div className="grid">
          <div className="card">
            <input id="card1" type="checkbox" checked />
            <label className="tgl-btn" htmlFor="card1">
              <span></span>
            </label>
            <div className="tgl-view">
              <div className="card-image">
                <img
                  src="https://picsum.photos/g/600/600"
                  alt="random image"
                />
              </div>
              <h2 className="card-title">Lorem Picsum</h2>
              <p className="card-detail">
                Just add your desired image size (width & height) after our URL, and you'll get a random image.<br />
                <br />
                https://picsum.photos/200/300<br />
                To get a square image, just add the size. https://picsum.photos/600
              </p>
            </div>
          </div>

          <div className="card">
            <input id="card2" type="checkbox" />
            <label className="tgl-btn" htmlFor="card2">
              <span></span>
            </label>
            <div className="tgl-view">
              <div className="card-image">
                <img
                  src="https://placekitten.com/g/600/600"
                  alt="kitten"
                />
              </div>
              <h2 className="card-title">placekitten</h2>
              <p className="card-detail">
                A quick and simple service for getting pictures of kittens for use as placeholders in your designs or code. Just put your image size (width & height) after our URL and you'll get a placeholder. <br /><br />
                Cats: http://placekitten.com/200/300<br />
                Gray: http://placekitten.com/g/200/300
              </p>
            </div>
          </div>

          <div className="card">
            <input id="card3" type="checkbox" />
            <label className="tgl-btn" htmlFor="card3">
              <span></span>
            </label>
            <div className="tgl-view">
              <div className="card-image">
                <img
                  src="https://loremflickr.com/g/600/600/mountain"
                  alt="flickr"
                />
              </div>
              <h2 className="card-title">loremflickr</h2>
              <p className="card-detail">
                https://loremflickr.com/g/320/240/mountain A random picture of 320 x 240 pixels. If not supplying any keyword, you'll get a picture matching the keyword kitten.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllvariousCards;
