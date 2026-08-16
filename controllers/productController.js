const Product = require("../models/Product");

const createProduct = async (req, res) => {
    try {
        const { name, description, price, quantity, image, supplierId } = req.body;

        if (!name || price === undefined || !supplierId) {
            return res.status(400).json({
                message: "Name, price, and supplierId are required.",
            });
        }

        const product = await Product.create({
            name,
            description,
            price,
            quantity: quantity || 0,
            image,
            supplierId,
        });

        return res.status(201).json({
            message: "Product created successfully.",
            product,
        });
    } catch (error) {
        console.error("Create product error:", error);

        return res.status(500).json({
            message: "Unable to create product.",
        });
    }
};

const getProducts = async (req, res) => {
    try {
        const products = await Product.findAll({
            order: [["id", "DESC"]],
        });

        return res.status(200).json({
            products,
        });
    } catch (error) {
        console.error("Get products error:", error);

        return res.status(500).json({
            message: "Unable to fetch products.",
        });
    }
};

const getProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found.",
            });
        }

        return res.status(200).json({
            product,
        });
    } catch (error) {
        console.error("Get product error:", error);

        return res.status(500).json({
            message: "Unable to fetch product.",
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found.",
            });
        }

        const {
            name,
            description,
            price,
            quantity,
            image,
            supplierId,
        } = req.body;

        await product.update({
            name: name ?? product.name,
            description: description ?? product.description,
            price: price ?? product.price,
            quantity: quantity ?? product.quantity,
            image: image ?? product.image,
            supplierId: supplierId ?? product.supplierId,
        });

        return res.status(200).json({
            message: "Product updated successfully.",
            product,
        });
    } catch (error) {
        console.error("Update product error:", error);

        return res.status(500).json({
            message: "Unable to update product.",
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found.",
            });
        }

        await product.destroy();

        return res.status(200).json({
            message: "Product deleted successfully.",
        });
    } catch (error) {
        console.error("Delete product error:", error);

        return res.status(500).json({
            message: "Unable to delete product.",
        });
    }
};

module.exports = {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct,
};