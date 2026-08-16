const Supplier = require("../models/Supplier");

const createSupplier = async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        if (!name || !email || !phone || !address) {
            return res.status(400).json({
                message: "Name, email, phone, and address are required.",
            });
        }

        const supplier = await Supplier.create({
            name,
            email,
            phone,
            address,
        });

        return res.status(201).json({
            message: "Supplier created successfully.",
            supplier,
        });
    } catch (error) {
        console.error("Create supplier error:", error);

        return res.status(500).json({
            message: "Unable to create supplier.",
        });
    }
};

const getSuppliers = async (req, res) => {
    try {
        const suppliers = await Supplier.findAll({
            order: [["id", "DESC"]],
        });

        return res.status(200).json({
            suppliers,
        });
    } catch (error) {
        console.error("Get suppliers error:", error);

        return res.status(500).json({
            message: "Unable to fetch suppliers.",
        });
    }
};

const getSupplier = async (req, res) => {
    try {
        const supplier = await Supplier.findByPk(req.params.id);

        if (!supplier) {
            return res.status(404).json({
                message: "Supplier not found.",
            });
        }

        return res.status(200).json({
            supplier,
        });
    } catch (error) {
        console.error("Get supplier error:", error);

        return res.status(500).json({
            message: "Unable to fetch supplier.",
        });
    }
};

const updateSupplier = async (req, res) => {
    try {
        const supplier = await Supplier.findByPk(req.params.id);

        if (!supplier) {
            return res.status(404).json({
                message: "Supplier not found.",
            });
        }

        const { name, email, phone, address } = req.body;

        await supplier.update({
            name: name ?? supplier.name,
            email: email ?? supplier.email,
            phone: phone ?? supplier.phone,
            address: address ?? supplier.address,
        });

        return res.status(200).json({
            message: "Supplier updated successfully.",
            supplier,
        });
    } catch (error) {
        console.error("Update supplier error:", error);

        return res.status(500).json({
            message: "Unable to update supplier.",
        });
    }
};

const deleteSupplier = async (req, res) => {
    try {
        const supplier = await Supplier.findByPk(req.params.id);

        if (!supplier) {
            return res.status(404).json({
                message: "Supplier not found.",
            });
        }

        await supplier.destroy();

        return res.status(200).json({
            message: "Supplier deleted successfully.",
        });
    } catch (error) {
        console.error("Delete supplier error:", error);

        return res.status(500).json({
            message: "Unable to delete supplier.",
        });
    }
};

module.exports = {
    createSupplier,
    getSuppliers,
    getSupplier,
    updateSupplier,
    deleteSupplier,
};