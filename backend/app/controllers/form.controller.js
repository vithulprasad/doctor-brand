const nodemailer = require("nodemailer");
require("dotenv").config();

// Configure Nodemailer
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST, 
  port: process.env.EMAIL_PORT, 
  secure: false, 
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASSWORD, 
  },
});

// Function to send email
const sendEmail = async (formData) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM, 
    to: process.env.EMAIL_TO, 
    subject: "New Contact Form Submission",
    text: `Name: ${formData.name}\nEmail: ${formData.email}\nQuery: ${formData.query}\nMessage: ${formData.message}`,
  };

  return transporter.sendMail(mailOptions);
};

// Function to send email for subscribtion form
const sendSubscriptionEmail = async (formData) => {
  console.log(formData,'this is the form data')
    const mailOptions = {
      from: process.env.EMAIL_FROM, 
      to: process.env.EMAIL_TO, 
      subject: "New Subscribtion Form Submission",
      text: `Email: ${formData.email}`,
    };
  
    return transporter.sendMail(mailOptions);
  };

exports.create = async (req, res) => {
  try {
    if (!req.body.email) {
      return res.status(400).send({
        message: "Email cannot be empty!",
      });
    }

    const form = {
      name: req.body.name,
      email: req.body.email,
      query: req.body.query,
      message: req.body.message,
    };

    await sendEmail(form);

    const response = {
      statusCode: 200,
      message: "Form submitted successfully.",
    };
    res.send(response);
  } catch (err) {
    console.error(err);
    res.status(500).send({
      statusCode: 500,
      message: err.message || "Some error occurred while submitting the form.",
    });
  }
};

exports.subscriptionFormEmail = async (req, res) => {
    try {
      if (!req.body.email) {
        return res.status(400).send({
          message: "Email cannot be empty!",
        });
      }
  
      const form = {
        email: req.body.email,
      };
  
      await sendSubscriptionEmail(form);
  
      const response = {
        statusCode: 200,
        message: "Form submitted successfully.",
      };
      res.send(response);
    } catch (err) {
      console.error(err);
      res.status(500).send({
        statusCode: 500,
        message: err.message || "Some error occurred while submitting the form.",
      });
    }
  };
