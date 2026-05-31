const Transaction = require("../models/Transaction");
const Budget = require("../models/Budget");

const getDashboardSummary = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      userId: req.user.id
    });

    const budgets = await Budget.find({
      userId: req.user.id
    });

    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpense;

    const alerts = [];

    budgets.forEach((budget) => {
      const spent = transactions
        .filter(
          (t) =>
            t.category === budget.category &&
            t.type === "expense"
        )
        .reduce((sum, t) => sum + t.amount, 0);

      if (spent > budget.limit) {
        alerts.push({
          category: budget.category,
          spent,
          limit: budget.limit
        });
      }
    });

    res.status(200).json({
      totalIncome,
      totalExpense,
      balance,
      transactionCount: transactions.length,
      alerts
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getDashboardSummary
};