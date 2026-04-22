import mongoose from "mongoose";

const tenantSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
            required: true,
        },
        propertyName: {
            type: String,
            required: true,
        },
        leaseStart: {
            type: String,
            required: true,
        },
        leaseEnd: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
    },
    { timestamps: true }
);

const Tenant = mongoose.model("Tenant", tenantSchema);

export default Tenant;