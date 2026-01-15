import User from "../models/User.js";
import Expense from "../models/Expense.js";

// GET ALL USERS
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL EXPENSES
export const getAllExpensesAdmin = async (req, res) => {
  try {
    const expenses = await Expense.find()
      .populate("employee", "name email role")
      .sort({ createdAt: -1 });

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// SIMPLE REPORT
export const getExpenseReport = async (req, res) => {
  try {
    const total = await Expense.countDocuments();
    const approved = await Expense.countDocuments({ status: "approved" });
    const rejected = await Expense.countDocuments({ status: "rejected" });
    const pending = await Expense.countDocuments({ status: "pending" });

    res.json({ total, approved, rejected, pending });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
