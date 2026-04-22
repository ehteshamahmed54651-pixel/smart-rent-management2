import Property from "../models/Property.js";
import Tenant from "../models/Tenant.js";
import Payment from "../models/Payment.js";

export const getAdminDashboard = async (req, res) => {
    try {
        const totalProperties = await Property.countDocuments();
        const totalTenants = await Tenant.countDocuments();
        const totalPayments = await Payment.countDocuments();
        const paidPayments = await Payment.countDocuments({ status: "paid" });
        const unpaidPayments = await Payment.countDocuments({ status: "unpaid" });
        const overduePayments = await Payment.countDocuments({ status: "overdue" });

        res.status(200).json({
            totalProperties,
            totalTenants,
            totalPayments,
            paidPayments,
            unpaidPayments,
            overduePayments,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch admin dashboard data",
            error: error.message,
        });
    }
};

export const getTenantDashboard = async (req, res) => {
    try {
        const tenantName = req.params.name;

        const tenant = await Tenant.findOne({ name: tenantName });
        const payments = await Payment.find({ tenantName });

        if (!tenant) {
            return res.status(404).json({ message: "Tenant not found" });
        }

        const latestPayment = payments.length > 0 ? payments[payments.length - 1] : null;

        res.status(200).json({
            tenant,
            latestPayment,
            paymentHistory: payments,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch tenant dashboard data",
            error: error.message,
        });
    }
};