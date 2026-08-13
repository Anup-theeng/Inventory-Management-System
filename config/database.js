const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./database/inventory.sqlite",
  logging: false,
});

module.exports = sequelize;