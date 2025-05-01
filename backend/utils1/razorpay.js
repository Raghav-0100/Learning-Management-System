import Razorpay from "razorpay";
import dotenv from "dotenv";
dotenv.config();

export const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

console.log("Loaded key:", process.env.RAZORPAY_KEY_ID);
console.log("Loaded secret defined:", !!process.env.RAZORPAY_SECRET);
