import jwt from "jsonwebtoken";
import {
  generateAccessToken,
  generateRefreshToken,
  setCookies,
} from "../lib/generateTokens.js";
import { decryptPassword, hashedPassword } from "../lib/hashing.password.js";
import { verificationMail, welcomeMail } from "../mail/email.js";
import User from "../models/user.model.js";
import VerificationOtp from "../models/verification.otp.model.js";

export const verifyEmail = async (req, resp) => {
  const { email } = req.body;
  try {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      return resp.status(400).json({
        success: false,
        message: "Email is required",
      });
    }
    if (!emailRegex.test(email)) {
      return resp.status(400).json({
        success: false,
        message: "Please enter valid email address",
      });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return resp.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const verificationOtpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);
    const hashedOtp = await hashedPassword(otp);
    await VerificationOtp.findOneAndUpdate(
      { email },
      {
        email,
        verificationOtp: hashedOtp,
        verificationOtpExpiresAt,
      },
      {
        upsert: true,
      }
    );
    await verificationMail(email, otp);

    resp.status(200).json({
      success: true,
      message: "Otp has been sent to your email",
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const signUp = async (req, resp) => {
  let { firstName, lastName, fullName, email, password, verificationCode } =
    req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  try {
    if (!firstName) {
      return resp.status(400).json({
        success: false,
        message: "Name is required",
      });
    }
    if (!lastName) {
      return resp.status(400).json({
        success: false,
        message: "Name is required",
      });
    }
    if (!email) {
      return resp.status(400).json({
        success: false,
        message: "Please provide email address",
      });
    }
    if (!password) {
      return resp.status(400).json({
        success: false,
        message: "Please provide password",
      });
    }
    if (!passwordRegex.test(password)) {
      return resp.status(400).json({
        success: false,
        message:
          "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character",
      });
    }
    if (!verificationCode) {
      return resp.status(400).json({
        success: false,
        message: "Please provide the otp",
      });
    }

    if (!emailRegex.test(email)) {
      return resp.status(400).json({
        success: false,
        message: "Please provide valid email address",
      });
    }

    const user = await User.findOne({ email });
    if (user) {
      return resp.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    firstName = firstName.replace(/\s+/g, " ").trim();
    lastName = lastName.replace(/\s+/g, " ").trim();

    const verificationOtp = await VerificationOtp.findOne({ email });
    if (!verificationOtp) {
      return resp.status(400).json({
        success: false,
        message: "getting some error while verifying code",
      });
    }
    if (verificationOtp.verificationOtpExpiresAt < Date.now()) {
      return resp.status(400).json({
        success: false,
        message: "Verification code has been expired",
      });
    }

    const decryptOtp = await decryptPassword(
      verificationCode,
      verificationOtp.verificationOtp
    );
    if (!decryptOtp) {
      return resp.status(400).json({
        success: false,
        message: "Invalid Otp",
      });
    }

    const hashPassword = await hashedPassword(password);
    fullName = `${firstName} ${lastName}`;
    const userData = await User.create({
      firstName,
      lastName,
      fullName,
      email,
      password: hashPassword,
      isVerified: true,
    });

    await VerificationOtp.deleteOne({ email });
    await welcomeMail(email, fullName);
    resp.status(201).json({
      success: true,
      message: "User has been created successfully",
      user: userData,
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const signIn = async (req, resp) => {
  const { email, password } = req.body;
  try {
    if (!email) {
      return resp.status(400).json({
        success: false,
        message: "Please provide email id",
      });
    }

    if (!password) {
      return resp.status(400).json({
        success: false,
        message: "Please provide password",
      });
    }

    const user = await User.findOne({ email: email });
    if (!user) {
      return resp.status(400).json({
        success: false,
        message: "Please provide correct credentials",
      });
    }

    if (!user.password) {
      return resp.status(400).json({
        success: false,
        message: "Please provide correct credentials",
      });
    }

    const isMatchPassword = await decryptPassword(password, user.password);
    if (!isMatchPassword) {
      return resp.status(400).json({
        success: false,
        message: "Please provide correct credentials",
      });
    }
    const refreshToken = generateRefreshToken(user._id);

    setCookies(resp, refreshToken);
    resp.status(200).json({
      success: true,
      message: "Logged in successfully",
      user,
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const refreshToken = async (req, resp) => {
  const REFRESH_SECRET = process.env.REFRESH_SECRET_TOKEN;
  try {
    const token = req.cookies.refreshToken;
    if (!token) {
      return resp.status(401).json({
        success: false,
        message: "Getting some error to get access token",
      });
    }
    const decoded = jwt.verify(token, REFRESH_SECRET);

    if (!decoded) {
      return resp.status(400).json({
        success: false,
        message: "Getting some error to get access token",
      });
    }
    const accessToken = generateAccessToken(decoded.userId);
    if (!accessToken) {
      return resp.status(400).json({
        success: false,
        message: "Getting some error to get access token",
      });
    }

    resp.status(200).json({
      success: true,
      accessToken,
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getProfile = async (req, resp) => {
  try {
    if (!req.user || !req.user.userId) {
      return resp.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    const userId = req.user.userId;
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return resp.status(400).json({
        success: false,
        message: "getting some error while getting profile",
      });
    }
    return resp.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const logout = async (req, resp) => {
  try {
    resp.clearCookie("refreshToken");
    return resp.status(200).json({
      success: true,
      message: "Logout successfully",
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const googleCallback = (req, resp) => {
  try {
    const { refreshToken } = req.user;
    setCookies(resp, refreshToken);
    resp.redirect(`${process.env.REDIRECT_URI}/profile`);
  } catch (error) {
    resp.redirect(`${process.env.REDIRECT_URI}/login`);
  }
};
