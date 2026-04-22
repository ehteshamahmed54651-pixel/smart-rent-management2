import express from "express";
import {
    getTenants,
    getTenantById,
    createTenant,
    updateTenant,
} from "../controllers/tenantController.js";

const router = express.Router();

router.get("/", getTenants);
router.get("/:id", getTenantById);
router.post("/", createTenant);
router.patch("/:id", updateTenant);

export default router;