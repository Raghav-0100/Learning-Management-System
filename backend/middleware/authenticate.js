import jwt from "jsonwebtoken"; 
import User from "../model/UserModel.js"; 
import { successResponse, errorResponse } from "../response.js"; 

export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log("Authorization header: ", authHeader);

  const token = authHeader?.split(" ").filter(Boolean)[1]; 
  console.log("Authorization header token: ", token); 

  if (!token) {
    return errorResponse(res, 401, "Unauthorized");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    console.log("Decoded token: ", decoded); 
    req.user = await User.findById(decoded.userId);
    if (!req.user) {
      return errorResponse(res, 401, "User not found");
    }
  } catch (error) {
    return errorResponse(res, 401, error.message);
  }

  next();
};

export const isAdmin = (req, res, next) => {
  if (!req.user?.role) {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};
