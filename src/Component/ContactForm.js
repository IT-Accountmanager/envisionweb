
import React from "react";
import logo from "./cont.png";

const ContactUs = () => {
  const styles = {
    container: {
      width: "100%",
      minHeight: "100vh",
      backgroundColor: "rgb(255, 255, 255,0.0)", 
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px 20px",
    },
    inner: {
      display: "flex",
      maxWidth: "1200px",
      width: "100%",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
    },
    left: {
      flex: "1",
      minWidth: "300px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "flex-start",
      color: "#000",  
      padding: "20px",
    },
    logo: {
      width: "150px",
      marginBottom: "20px",
    },
    title: {
      fontSize: "2rem",
      fontWeight: "bold",
      marginBottom: "10px",
      color:"white",
    },
    right: {
      flex: "1.5",
      minWidth: "300px",
      backgroundColor: "transparent",
      display: "flex",
      flexDirection: "column",
      gap: "15px",
      padding: "20px",
    },
    row: {
      display: "flex",
      gap: "15px",
      flexWrap: "wrap",
    },
    input: {
      flex: "1",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "14px",
      backgroundColor: "#fff",
    },
    select: {
      flex: "1",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "14px",
      backgroundColor: "#fff",
    },
    textarea: {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "14px",
      minHeight: "150px",
      backgroundColor: "#fff",
    },
    checkboxContainer: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "16px",
      color: "white",
    },
    submitBtn: {
      alignSelf: "center",
      backgroundColor: "#ddf105ff",
      color: "black",
      padding: "10px 30px",
      borderRadius: "25px",
      border: "none",
      cursor: "pointer",
      fontSize: "16px",
    },
    link: {
      color: "#000",
      fontSize: "12px",
      textAlign: "center",
      marginTop: "10px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        <div style={styles.left}>
          <img src={logo} alt="Envision Logo" style={styles.logo} />
          <h2 style={styles.title}>Contact Us</h2>
        </div>

        <form style={styles.right}>
          <div style={styles.row}>
            <input type="text" placeholder="First Name" style={styles.input} />
            <input type="text" placeholder="Last Name" style={styles.input} />
          </div>
          <div style={styles.row}>
            <input type="email" placeholder="Work Email" style={styles.input} />
            <input type="text" placeholder="Job Title" style={styles.input} />
          </div>
          <div style={styles.row}>
            <input type="text" placeholder="Company" style={styles.input} />
            <select style={styles.select}>
              <option>Country</option>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
            </select>
          </div>
          <textarea placeholder="Message" style={styles.textarea}></textarea>
          <label style={styles.checkboxContainer}>
            <input type="checkbox" /> I confirm, I have read and agree to
            Envision's Privacy Policy and consent to sharing my information.
          </label>
          <label style={styles.checkboxContainer}>
            <input type="checkbox" /> I would like to receive alerts and updates
            from Envision.
          </label>
          <button type="submit" style={styles.submitBtn}>
            Submit
          </button>
          <a href="#" style={styles.link}>
            Click here to opt out of Envision's mailing lists.
          </a>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
