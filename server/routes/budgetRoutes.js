const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createBudget,
  getBudgets
} = require("../controllers/budgetController");

router.post("/", protect, createBudget);

router.get("/", protect, getBudgets);

module.exports = router;