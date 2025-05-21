import express from "express";
import mongoose from "mongoose";

import dotenv from "dotenv";
dotenv.config(); 

import cors from "cors";
import cookieParser from "cookie-parser";
import session from "express-session";
import passport from "passport";
import jwt from "jsonwebtoken";
import path from "path";
import { fileURLToPath } from "url";
import userRoute from "./routes/UserRoute.js";
import ProfileRoute from "./routes/ProfileRoute.js";
import courseRoute from "./routes/courseRoute.js";
import categoryRoute from "./routes/courseCategoryRoute.js";
import courseContentRoute from './routes/courseContent.js';
import "./passport.js";
import braintreeRoutes from "./routes/braintreeRoutes.js";
import i18n from './i18n.js';





const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();


app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.json());
app.use(cookieParser());
app.use(i18n.init);


app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
}));




app.use(session({
  secret: process.env.SESSION_SECRET || process.env.JWT_SECRET_KEY,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true
  }
}));


app.use(passport.initialize());
app.use(passport.session());


app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: `${process.env.FRONTEND_URL}/login` }),
  (req, res) => {
    const user = req.user;

    const token = jwt.sign(
      {
        userId: user._id, 
        username: user.username,
        email: user.email,
        photo: user.picture,
      },
      process.env.JWT_SECRET_KEY || "your-secret-key",
      { expiresIn: "1h" }
    );

    res.redirect(`${process.env.FRONTEND_URL}/auth-success?token=${token}`);
  }
);

app.get('/logout', (req, res) => {
  req.logout(() => {
    res.redirect(process.env.FRONTEND_URL);
  });
});

app.get('/user', (req, res) => {
  console.log(req.user)
  if (req.user) {
    return res.json({
      username: req.user.username || "",
      email: req.user.email || "",
      photo: req.user.picture || ""
    });
  } else {
    res.json(null);
  }
});

app.use("/user", userRoute);
app.use("/profile", ProfileRoute);
app.use("/courses", courseRoute);
app.use("/category", categoryRoute);
app.use('/coursecontent', courseContentRoute);
app.use("/api/braintree", braintreeRoutes);


try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");
} catch (error) {
  console.error("MongoDB connection error:", error);
}

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
