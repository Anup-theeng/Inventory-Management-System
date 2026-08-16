const sequelize = require("../config/database");

const User = require("./User");
const Supplier = require("./Supplier");
const Product = require("./Product");
const Stock = require("./Stock");
const Order = require("./Order");


// ========================================
// SUPPLIER → PRODUCTS
// ========================================

// One Supplier can have many Products
Supplier.hasMany(Product, {
  foreignKey: "supplierId",
  onDelete: "RESTRICT",
});

// Each Product belongs to one Supplier
Product.belongsTo(Supplier, {
  foreignKey: "supplierId",
});


// ========================================
// PRODUCT → STOCK TRANSACTIONS
// ========================================

// One Product can have many Stock Transactions
Product.hasMany(Stock, {
  foreignKey: "productId",
  onDelete: "CASCADE",
});

// Each Stock Transaction belongs to one Product
Stock.belongsTo(Product, {
  foreignKey: "productId",
});


// ========================================
// USER → ORDERS
// ========================================

// One User can have many Orders
User.hasMany(Order, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});

// Each Order belongs to one User
Order.belongsTo(User, {
  foreignKey: "userId",
});


// ========================================
// PRODUCT → ORDERS
// ========================================

// One Product can have many Orders
Product.hasMany(Order, {
  foreignKey: "productId",
  onDelete: "RESTRICT",
});

// Each Order belongs to one Product
Order.belongsTo(Product, {
  foreignKey: "productId",
});


// ========================================
// EXPORT
// ========================================

module.exports = {
  sequelize,
  User,
  Supplier,
  Product,
  Stock,
  Order,
};