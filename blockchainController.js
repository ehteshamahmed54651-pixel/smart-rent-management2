import crypto from "crypto";
import Payment from "../models/Payment.js";

export const recordPaymentOnBlockchain = async (req, res) => {
    try {
        const payment = await Payment.findById(req.params.id);

        if (!payment) {
            return res.status(404).json({ message: "Payment not found" });
        }

        if (payment.status !== "paid") {
            return res.status(400).json({
                message: "Only paid payments can be recorded on blockchain",
            });
        }

        // If proof already exists, just return it
        if (payment.receiptHash && payment.blockchainTxHash) {
            return res.status(200).json({
                message: "Blockchain proof already exists",
                receiptHash: payment.receiptHash,
                blockchainTxHash: payment.blockchainTxHash,
                payment,
            });
        }

        const rawData = `${payment._id}-${payment.tenantName}-${payment.propertyName}-${payment.amount}-${payment.dueDate}-${Date.now()}`;

        const receiptHash = crypto
            .createHash("sha256")
            .update(rawData)
            .digest("hex");

        const blockchainTxHash = "0x" + crypto.randomBytes(32).toString("hex");

        payment.receiptHash = receiptHash;
        payment.blockchainTxHash = blockchainTxHash;

        await payment.save();

        res.status(200).json({
            message: "Payment proof recorded on blockchain demo layer",
            receiptHash,
            blockchainTxHash,
            payment,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to record blockchain proof",
            error: error.message,
        });
    }
};

export const getPaymentProof = async (req, res) => {
    try {
        const payment = await Payment.findById(req.params.id);

        if (!payment) {
            return res.status(404).json({ message: "Payment not found" });
        }

        res.status(200).json({
            paymentId: payment._id,
            tenantName: payment.tenantName,
            propertyName: payment.propertyName,
            amount: payment.amount,
            status: payment.status,
            receiptHash: payment.receiptHash,
            blockchainTxHash: payment.blockchainTxHash,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch blockchain proof",
            error: error.message,
        });
    }
};