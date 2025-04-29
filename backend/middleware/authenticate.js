import jwt from 'jsonwebtoken';
import User from '../model/UserModel.js';

export const authenticate = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ errors: "Token missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    const userId = decoded.userId || decoded._id;

    if (!userId) {
      return res.status(400).json({ errors: "Invalid token: no user ID found in token" });
    }

    const user = await User.findById(userId);

    // console.log("Decoded Token:", decoded);
    // console.log("User:", user);

    if (!user) {
      return res.status(404).json({ errors: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ errors: "Invalid token: " + error.message });
  }
};


export const isAdmin = (req, res, next) => {
  if (!req.user?.role) {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

