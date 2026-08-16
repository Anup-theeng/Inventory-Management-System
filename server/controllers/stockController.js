const { Stock, Product } = require("../models");

const createStockTransaction = async (req, res) => {
    try {
        const { productId, type, quantity, note } = req.body;

        if (!productId || !type || !quantity) {
            return res.status(400).json({
                message: "Product ID, type, and quantity are required.",
            });
        }

        if (!["IN", "OUT"].includes(type)) {
            return res.status(400).json({
                message: "Type must be either IN or OUT.",
            });
        }

        if (quantity <= 0) {
            return res.status(400).json({
                message: "Quantity must be greater than 0.",
            });
        }

        const product = await Product.findByPk(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found.",
            });
        }

        if (type === "OUT" && product.quantity < quantity) {
            return res.status(400).json({
                message: "Insufficient stock.",
            });
        }

        if (type === "IN") {
            product.quantity += quantity;
        } else {
            product.quantity -= quantity;
        }

        await product.save();

        const transaction = await Stock.create({
            productId,
            type,
            quantity,
            note,
        });

        return res.status(201).json({
            message: `Stock ${type === "IN" ? "added" : "removed"} successfully.`,
            transaction,
            currentStock: product.quantity,
        });
    } catch (error) {
        console.error("Stock transaction error:", error);

        return res.status(500).json({
            message: "Unable to process stock transaction.",
        });
    }
};

const getStockTransactions = async (req, res) => {
    try {
        const transactions = await Stock.findAll({
            include: [
                {
                    model: Product,
                    attributes: ["id", "name", "quantity"],
                },
            ],
            order: [["id", "DESC"]],
        });

        return res.status(200).json({
            transactions,
        });
    } catch (error) {
        console.error("Get stock transactions error:", error);

        return res.status(500).json({
            message: "Unable to fetch stock transactions.",
        });
    }
};

module.exports = {
    createStockTransaction,
    getStockTransactions,
};