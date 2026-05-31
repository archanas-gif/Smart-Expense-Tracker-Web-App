const Budget = require("../models/Budget");

// Create Budget
const createBudget = async (req, res) => {
  try {
    const budget = await Budget.create({
      ...req.body,
      userId: req.user.id
    });

    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get Budgets
const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({
      userId: req.user.id
    });

    res.status(200).json(budgets);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createBudget,
  getBudgets
};