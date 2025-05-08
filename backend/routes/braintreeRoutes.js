import express from "express";
import { generateToken, processPayment } from "../controller/braintreeController.js";
const router = express.Router();

router.get("/token", generateToken);
router.post("/checkout", processPayment);

export default router;
