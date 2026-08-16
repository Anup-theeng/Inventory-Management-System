const express = require("express");

const {
  createSupplier,
  getSuppliers,
  getSupplier,
  updateSupplier,
  deleteSupplier,
} = require("../controllers/supplierController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();


// Logged-in users can view suppliers
router.get("/", protect, getSuppliers);

router.get("/:id", protect, getSupplier);


// Only admins can modify suppliers
router.post("/", protect, adminOnly, createSupplier);

router.put("/:id", protect, adminOnly, updateSupplier);

router.delete("/:id", protect, adminOnly, deleteSupplier);


module.exports = router;