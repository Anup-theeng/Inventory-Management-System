const express = require("express");

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();


// ========================================
// CLIENT
// ========================================

// Place an order
router.post(
  "/",
  protect,
  createOrder
);


// View own orders
router.get(
  "/my-orders",
  protect,
  getMyOrders
);


// ========================================
// ADMIN
// ========================================

// View all orders
router.get(
  "/all",
  protect,
  adminOnly,
  getAllOrders
);


// Update order status
router.put(
  "/:id/status",
  protect,
  adminOnly,
  updateOrderStatus
);


module.exports = router;