// Import the required modules at the top of your server.js file
const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Define a simple GET route
app.get("/", (req, res) => {
  res.send("Server is running!"); 
});

// POST route to handle form submissions
app.post("/send-email", (req, res) => {
  const { name, email, phone, message } = req.body;

  // Configure nodemailer
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "your-email@gmail.com",
      pass: "your-email-password",
    },
  });

  // Email options
  const mailOptions = {
    from: email,
    to: "contact@AA Applications.com",
    subject: "New Contact Form Submission",
    text: `You have a new contact form submission:
    Name: ${name}
    Email: ${email}
    Phone: ${phone}
    Message: ${message}`,
  };

  // Send email
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log(error);
      return res.status(500).send("Error sending email");
    }
    console.log("Email sent: " + info.response);
    res.status(200).send("Email sent successfully");
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
