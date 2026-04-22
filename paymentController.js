import Payment from "../models/Payment.js";

export const getPayments = async (req, res) => {
    try {
        const payments = await Payment.find();
        res.status(200).json(payments);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch payments",
            error: error.message,
        });
    }
};

export const getPaymentById = async (req, res) => {
    try {
        const payment = await Payment.findById(req.params.id);

        if (!payment) {
            return res.status(404).json({ message: "Payment not found" });
        }

        res.status(200).json(payment);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch payment",
            error: error.message,
        });
    }
};

export const createPayment = async (req, res) => {
    try {
        const { tenantName, propertyName, amount, dueDate, paidDate, status } = req.body;

        const payment = new Payment({
            tenantName,
            propertyName,
            amount,
            dueDate,
            paidDate,
            status,
        });

        const savedPayment = await payment.save();
        res.status(201).json(savedPayment);
    } catch (error) {
        res.status(500).json({
            message: "Failed to create payment",
            error: error.message,
        });
    }
};

export const updatePaymentStatus = async (req, res) => {
    try {
        const { status, paidDate, receiptHash, blockchainTxHash } = req.body;

        const payment = await Payment.findByIdAndUpdate(
            req.params.id,
            { status, paidDate, receiptHash, blockchainTxHash },
            { new: true }
        );

        if (!payment) {
            return res.status(404).json({ message: "Payment not found" });
        }

        res.status(200).json(payment);
    } catch (error) {
        res.status(500).json({
            message: "Failed to update payment",
            error: error.message,
        });
    }
};