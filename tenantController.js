import Tenant from "../models/Tenant.js";

export const getTenants = async (req, res) => {
    try {
        const tenants = await Tenant.find();
        res.status(200).json(tenants);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch tenants",
            error: error.message,
        });
    }
};

export const getTenantById = async (req, res) => {
    try {
        const tenant = await Tenant.findById(req.params.id);

        if (!tenant) {
            return res.status(404).json({ message: "Tenant not found" });
        }

        res.status(200).json(tenant);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch tenant",
            error: error.message,
        });
    }
};

export const createTenant = async (req, res) => {
    try {
        const { name, email, phone, propertyName, leaseStart, leaseEnd, status } = req.body;

        const tenant = new Tenant({
            name,
            email,
            phone,
            propertyName,
            leaseStart,
            leaseEnd,
            status,
        });

        const savedTenant = await tenant.save();
        res.status(201).json(savedTenant);
    } catch (error) {
        res.status(500).json({
            message: "Failed to create tenant",
            error: error.message,
        });
    }
};

export const updateTenant = async (req, res) => {
    try {
        const tenant = await Tenant.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });

        if (!tenant) {
            return res.status(404).json({ message: "Tenant not found" });
        }

        res.status(200).json(tenant);
    } catch (error) {
        res.status(500).json({
            message: "Failed to update tenant",
            error: error.message,
        });
    }
};