import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const sendEmail = async ({ to, subject, html }) => {
  // Create a transporter using your email service credentials
  const transporter = nodemailer.createTransport({
    service: "gmail", // Change if using another provider
    auth: {
      user: process.env.EMAIL_USER, // Your email address
      pass: process.env.EMAIL_PASS, // Your email password or app password
    },
  });

  // Email options
  const mailOptions = {
    from: `"OK Officer" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  };

  // Send the email
  await transporter.sendMail(mailOptions);
};

export default sendEmail;
