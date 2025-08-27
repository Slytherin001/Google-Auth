import jwt from "jsonwebtoken";
import dotenv from"dotenv"

dotenv.config();

const ACCESS_SECRET = process.env.ACCESS_SECRET_TOKEN;
const REFRESH_SECRET = process.env.REFRESH_SECRET_TOKEN;

export const generateAccessToken = (userId) => {
  const accessToken = jwt.sign({ userId }, ACCESS_SECRET, { expiresIn: "15m" });
  return accessToken;
};

export const generateRefreshToken = (userId) => {
  const refreshToken = jwt.sign({ userId }, REFRESH_SECRET);
  return refreshToken;
};

export const setCookies = (resp, refreshToken) => {
  resp.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};
