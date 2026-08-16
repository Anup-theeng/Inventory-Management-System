const express = require("express");

const {
  createStockTransaction,
  getStockTransactions,
} = require("../controllers/stockController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();


// Only admins can manage stock
router.post(
  "/",
  protect,
  adminOnly,
  createStockTransaction
);


// Logged-in users can view stock transactions
router.get(
  "/",
  protect,
  getStockTransactions
);


module.exports = router;