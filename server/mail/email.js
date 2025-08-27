import mailer from "./email.config.js";
import {
  VERIFICATION_EMAIL_TEMPLATE,
  WELCOMEEMAIL,
} from "./email.templates.js";

export const verificationMail = async (email, verificationOtp) => {
  try {
    await mailer(
      email,
      "Verify Your Email",
      VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationOtp)
    );
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const welcomeMail = async (email, name) => {
  try {
    await mailer(
      email,
      "Welcome to Ocean Bite",
      WELCOMEEMAIL.replace("{name}", name)
    );
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
