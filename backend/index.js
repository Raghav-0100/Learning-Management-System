import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import cookieParser from "cookie-parser";
import userRoute from "./routes/UserRoute.js";
import ProfileRoute from "./routes/ProfileRoute.js"; 
import session from "express-session";
import passport from 'passport'; 
import './passport.js';
import jwt from 'jsonwebtoken';
import courseRoute from './routes/courseRoute.js';
import category from './routes/courseCategoryRoute.js'


const app = express();



app.use(cors({
  origin: process.env.FRONTEND_URL, 
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));


console.log("Allowed origin:", process.env.FRONTEND_URL);

app.use(express.json());
app.use(cookieParser());


app.use(session({
    secret: 'your-secret-key',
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
  passport.authenticate('google', { scope: ['profile', 'email'] }));

  app.get('/auth/google/callback',
    passport.authenticate('google', { failureRedirect: `${process.env.FRONTEND_URL}/Login` }),
    (req, res) => {
      const user = req.user;
  
      const token = jwt.sign(
        {
          username: user.username,
          email: user.email,
          photo: user.photo
        },
        'your-secret-key', 
        { expiresIn: '1h' }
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
  if (req.user) {
    return res.json({
      username: req.user.username || req.user.displayName || '',
      email: req.user.email || req.user.emails?.[0]?.value || '',
      photo: req.user.photo || req.user.photos?.[0]?.value || ''
    });
  } else {
    res.json(null);
  }
});


app.use("/user", userRoute);
app.use("/profile",ProfileRoute);
app.use('/courses', courseRoute);
app.use('/category',category)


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
