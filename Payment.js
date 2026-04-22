import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
    {
        tenantName: {
            type: String,
            required: true,
        },
        propertyName: {
            type: String,
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        dueDate: {
            type: String,
            required: true,
        },
        paidDate: {
            type: String,
            default: "",
        },
        status: {
            type: String,
            enum: ["paid", "unpaid", "overdue"],
            default: "unpaid",
        },
        receiptHash: {
            type: String,
            default: "",
        },
        blockchainTxHash: {
            type: String,
            default: "",
        },
    },
    { timestamps: true }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;