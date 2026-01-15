import express from "express";
import {
  createExpense,
  getMyExpenses,
  getAllExpenses,
  updateExpenseStatus,
} from "../controllers/expenseController.js";

import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// Employee
router.post("/", protect, authorizeRoles("employee"), createExpense);
router.get("/my", protect, authorizeRoles("employee"), getMyExpenses);

// Manager
router.get("/", protect, authorizeRoles("manager"), getAllExpenses);
router.put("/:id", protect, authorizeRoles("manager"), updateExpenseStatus);

export default router;
