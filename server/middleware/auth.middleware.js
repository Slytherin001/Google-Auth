import jwt from "jsonwebtoken";

export const authenticateUser = async (req, resp, next) => {
  const ACCESS_SECRET = process.env.ACCESS_SECRET_TOKEN;
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return resp.status(401).json({
        success: false,
        message: "Getting some error while authentication",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, ACCESS_SECRET);
    if (!decoded) {
      return resp.status(400).json({
        success: false,
        message: "getting invalid token",
      }); 
    }

    req.user = { userId: decoded.userId };
    next();
  } catch (error) {
    return resp.status(500).json({
      success: false,
      mesage: "Internal server error",
    });
  }
};
