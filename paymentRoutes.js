import express from "express";
import {
    getPayments,
    getPaymentById,
    createPayment,
    updatePaymentStatus,
} from "../controllers/paymentController.js";

const router = express.Router();

router.get("/", getPayments);
router.get("/:id", getPaymentById);
router.post("/", createPayment);
router.patch("/:id", updatePaymentStatus);

export default router;