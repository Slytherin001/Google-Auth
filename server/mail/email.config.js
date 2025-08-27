import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const SMTP_EMAIL = process.env.SMTP_EMAIL;
const SMTP_PASSWORD = process.env.SMTP_PASSWORD;

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  requireTLS: true,
  auth: {
    user: SMTP_EMAIL,
    pass: SMTP_PASSWORD,
  },
});

const mailer = (email, subject, content) => {
  try {
    const mailOptions = {
      from: SMTP_EMAIL,
      to: email,
      subject: subject,
      html: content,
    };
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log(error.message);
      }
      console.log(info?.messageId);
    });
  } catch (error) {
    console.log(error.message);
  }
};

export default mailer;
