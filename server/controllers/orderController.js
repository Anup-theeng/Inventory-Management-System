const { Order, Product } = require("../models");


// ========================================
// CREATE ORDER
// ========================================

const createOrder = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // Check input
    if (!productId || !quantity) {
      return res.status(400).json({
        message: "Product ID and quantity are required.",
      });
    }

    // Validate quantity
    if (quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be at least 1.",
      });
    }

    // Find product
    const product = await Product.findByPk(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found.",
      });
    }

    // Check stock
    if (product.quantity < quantity) {
      return res.status(400).json({
        message: "Not enough stock available.",
      });
    }

    // Calculate total price
    const totalPrice = product.price * quantity;

    // Deduct stock
    product.quantity -= quantity;
    await product.save();

    // Create order
    const order = await Order.create({
      userId: req.user.id,
      productId: product.id,
      quantity,
      totalPrice,
      status: "pending",
    });

    return res.status(201).json({
      message: "Order placed successfully.",
      order,
    });

  } catch (error) {
    console.error("Create order error:", error);

    return res.status(500).json({
      message: "Unable to create order.",
    });
  }
};


// ========================================
// GET MY ORDERS
// ========================================

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: {
        userId: req.user.id,
      },
      include: [
        {
          model: Product,
          attributes: [
            "id",
            "name",
            "price",
            "image",
          ],
        },
      ],
      order: [
        ["createdAt", "DESC"],
      ],
    });

    return res.status(200).json(orders);

  } catch (error) {
    console.error("Get my orders error:", error);

    return res.status(500).json({
      message: "Unable to fetch orders.",
    });
  }
};


// ========================================
// GET ALL ORDERS — ADMIN
// ========================================

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        {
          model: Product,
          attributes: [
            "id",
            "name",
            "price",
          ],
        },
      ],
      order: [
        ["createdAt", "DESC"],
      ],
    });

    return res.status(200).json(orders);

  } catch (error) {
    console.error("Get all orders error:", error);

    return res.status(500).json({
      message: "Unable to fetch orders.",
    });
  }
};


// ========================================
// UPDATE ORDER STATUS — ADMIN
// ========================================

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "approved",
      "rejected",
      "completed",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status.",
      });
    }

    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    order.status = status;

    await order.save();

    return res.status(200).json({
      message: "Order status updated successfully.",
      order,
    });

  } catch (error) {
    console.error("Update order status error:", error);

    return res.status(500).json({
      message: "Unable to update order status.",
    });
  }
};


module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
};