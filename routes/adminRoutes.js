import express from "express";
import {
  getAllUsers,
  getAllExpensesAdmin,
  getExpenseReport,
} from "../controllers/adminController.js";

import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/users", protect, authorizeRoles("admin"), getAllUsers);
router.get("/expenses", protect, authorizeRoles("admin"), getAllExpensesAdmin);
router.get("/report", protect, authorizeRoles("admin"), getExpenseReport);

export default router;
