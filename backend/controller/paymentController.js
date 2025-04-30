import { instance } from '../utils1/razorpay.js'; 
import crypto from 'crypto';
import Payment from "../model/Payment.js";


export const checkout = async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    console.log("Received amount:", amount);

    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ error: "Invalid or missing amount" });
    }

    const options = {
      amount: amount * 100,  
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`
    };

    console.log("Creating order with options:", options);

    const order = await instance.orders.create(options);
    console.log("Razorpay order:", order);

    res.status(200).json({ success: true, order });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};


export const paymentVerification = async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    userId,
    courseId,
    amount
  } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_SECRET)
    .update(body.toString())
    .digest("hex");

  const isAuthentic = expectedSignature === razorpay_signature;

  if (isAuthentic) {

    await Payment.create({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      user: userId,
      course: courseId,
      amount,
    });

    res.status(200).json({ success: true, message: "Payment verified and saved" });
  } else {
    res.status(400).json({ success: false, message: "Signature mismatch" });
  }
};
