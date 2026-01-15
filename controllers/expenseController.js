import Expense from "../models/Expense.js";

/**
 * @desc    Submit new expense (Employee)
 * @route   POST /api/expenses
 */
export const createExpense = async (req, res) => {
  try {
    const { amount, purpose, expenseDate } = req.body;

    if (!amount || !purpose || !expenseDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const expense = await Expense.create({
      employee: req.user._id,
      amount,
      purpose,
      expenseDate,
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc    Get logged-in employee expenses
 * @route   GET /api/expenses/my
 */
export const getMyExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ employee: req.user._id })
      .sort({ createdAt: -1 });

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc    Manager gets all expenses
 * @route   GET /api/expenses
 */
export const getAllExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find()
      .populate("employee", "name email")
      .sort({ createdAt: -1 });

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc    Approve or reject expense
 * @route   PUT /api/expenses/:id
 */
export const updateExpenseStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    expense.status = status;
    await expense.save();

    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
