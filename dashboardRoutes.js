import express from "express";
import {
    getAdminDashboard,
    getTenantDashboard,
} from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/admin", getAdminDashboard);
router.get("/tenant/:name", getTenantDashboard);

export default router;