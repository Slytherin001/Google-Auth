import mongoose from "mongoose";

const verificationOtpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
    },
    verificationOtp: {
      type: String,
      required: true,
    },
    verificationOtpExpiresAt: {
      type: String,
    },
  },
  {
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 500,
    },
  }
);

const VerificationOtp = mongoose.model(
  "verificationOtp",
  verificationOtpSchema
);
export default VerificationOtp;
