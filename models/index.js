const sequelize = require("../config/database");

const User = require("./User");
const Supplier = require("./Supplier");
const Product = require("./Product");

// One Supplier can have many Products
Supplier.hasMany(Product, {
  foreignKey: "supplierId",
  onDelete: "RESTRICT",
});

// Each Product belongs to one Supplier
Product.belongsTo(Supplier, {
  foreignKey: "supplierId",
});

module.exports = {
  sequelize,
  User,
  Supplier,
  Product,
};