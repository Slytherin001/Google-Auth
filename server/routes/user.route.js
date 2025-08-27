import express from "express";
import passport from "passport";
import {
  getProfile,
  googleCallback,
  logout,
  refreshToken,
  signIn,
  signUp,
  verifyEmail,
} from "../controllers/user.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";
import { renderErrorPage } from "../utils/renderErrorPage.js";
const router = express.Router();

router.post("/verify-email", verifyEmail);
router.post("/signup", signUp);
router.post("/signin", signIn);
router.get("/refresh-token", refreshToken);
router.get("/profile", authenticateUser, getProfile);
router.get("/logout", logout);

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

// router.get(
//   "/google/callback",
//   (req, res, next) => {
//     passport.authenticate("google", { session: false }, (err, data, info) => {
//       if (err)
//         return res.status(500).json({ success: false, message: err.message });
//       if (!data) {
//         // data is null when login fails
//         return res.status(400).json({ success: false, message: info.message }); // <-- info.message contains "Please provide the password"
//       }
//       req.user = data; // { user, refreshToken }
//       next();
//     })(req, res, next);
//   },
//   googleCallback
// );


router.get("/google/callback", (req, res, next) => {
  passport.authenticate("google", { session: false }, (err, data, info) => {
    if (err) {
      return renderErrorPage(res, "Something went wrong. Please try again later.");
    }
    if (!data) {
      // data is null when login fails
      return renderErrorPage(res, info?.message || "Login failed");
    }
    req.user = data; // { user, refreshToken }
    next();
  })(req, res, next);
}, googleCallback);

export default router;
