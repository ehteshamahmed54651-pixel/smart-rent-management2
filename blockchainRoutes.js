import express from "express";
import {
    recordPaymentOnBlockchain,
    getPaymentProof,
} from "../controllers/blockchainController.js";

const router = express.Router();

router.post("/record-payment/:id", recordPaymentOnBlockchain);
router.get("/proof/:id", getPaymentProof);

export default router;