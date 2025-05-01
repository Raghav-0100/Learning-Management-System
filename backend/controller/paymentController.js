import { instance } from "../utils1/razorpay.js";
import crypto from "crypto";
import Payment from "../model/Payment.js";


export const checkout = async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ error: "Invalid or missing amount" });
    }

    const options = {
      amount: amount * 100,  
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`,
    };

    console.log("Creating Razorpay order:", options);
    const order = await instance.orders.create(options);
    console.log("Razorpay order response:", order);

    return res.status(200).json({ success: true, order });
  } catch (err) {

    console.error("FULL ERROR OBJECT:", err);
   
    if (err.error) {
      console.error("RAZORPAY ERROR:", JSON.stringify(err.error, null, 2));
    }

    const message =
      err.error?.description ||
      err.message ||
      "Internal Server Error";


    const status = err.statusCode || 500;
    return res.status(status).json({ error: message });
  }
};


export const paymentVerification = async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    userId,
    courseIds,
    amount,
  } = req.body;


  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    return res.status(400).json({ success: false, message: "Signature mismatch" });
  }

  await Payment.create({
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    user: userId,
    courses: courseIds,
    amount,
  });

  res.status(200).json({ success: true, message: "Payment verified and saved" });
};
