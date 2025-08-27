import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import passport from "passport";

//Routes Import
import userRoutes from "./routes/user.route.js";
import { connectDB } from "./database/db.js";

//Passport Config
import "./lib/passport.js";

//Variables
const app = express();
const PORT = process.env.PORT;

//Middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());
// app.use(
//   session({
//     secret: process.env.SESSION_SECRET_TOKEN,
//     resave: false,
//     saveUninitialized: false,
//   })
// );
app.use(passport.initialize());

//Routes
app.use("/api/v1/user", userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}: http://localhost:${PORT}`);
  connectDB();
});
