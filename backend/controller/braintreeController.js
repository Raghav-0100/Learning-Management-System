import { gateway } from "../utils1/braintreeGateway.js";
import Payment from "../model/Payment.js"; 
import User from "../model/UserModel.js";
import { successResponse, errorResponse } from "../response.js";
import i18n from '../i18n.js';

export const generateToken = async (req, res) => {
  try {
    const { clientToken } = await gateway.clientToken.generate({});
    res.json({ clientToken });
  } catch (err) {
  //  console.error("Braintree token error:", err);
    res.status(500).json({ error: res.__('generateToken.error') });
  }
};


export const processPayment = async (req, res) => {
  const { paymentMethodNonce, amount, userId, courseIds } = req.body;
  try {
    const result = await gateway.transaction.sale({
      amount: amount.toFixed(2),
      paymentMethodNonce,
      options: { submitForSettlement: true },
    });

    if (!result.success) {
      return res.status(400).json({ error: result.message });
    }

    await Payment.create({
      braintreeId: result.transaction.id,
      amount: result.transaction.amount,
      user: userId,
      courses: courseIds,
      paymentStatus: result.transaction.status,
    });


    await User.findByIdAndUpdate(
      userId,
      { $addToSet: { ownedCourses: { $each: courseIds } } },
      { new: true }
    );

    return res.json({ success: true, transaction: result.transaction });
  } catch (err) {
    console.error("Braintree checkout error:", err);
    return res.status(500).json({ error: err.message });
  }
};
