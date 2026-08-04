import React, { useEffect } from "react";
import Techabout from "./Techabout";
import Techservices from "./Techservices";
import Bankingexplore from "./Bankingexplore";
import Techsolution from "./Techsolution";
import Techbanner from "./Techbanner";

const Techmedia = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      style={{
        backgroundImage:
          "url('/image/3662a43d-artificial-intelligence.jpeg.optimal.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <div style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}>
        <Techbanner/>
        <Techabout/>
        <Techservices/>

        {/* <Bankingexplore/> */}
        <Techsolution/>
      </div>
    </div>
  );
};

export default Techmedia;
