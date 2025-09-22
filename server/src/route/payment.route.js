import express from "express";
import { createCheckoutSession } from "../controller/payment-controller.js";

const router = express.Router();

router.post("/payment",createCheckoutSession);

export default router;
