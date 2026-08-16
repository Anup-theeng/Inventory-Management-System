const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const { sequelize } = require("./models");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const supplierRoutes = require("./routes/supplierRoutes");
const stockRoutes = require("./routes/stockRoutes");
const orderRoutes = require("./routes/orderRoutes");


// Load environment variables
dotenv.config();


// Create Express app
const app = express();


// ========================================
// MIDDLEWARE
// ========================================

app.use(cors());

app.use(express.json());


// ========================================
// API ROUTES
// ========================================

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

app.use("/api/suppliers", supplierRoutes);

app.use("/api/stock", stockRoutes);

app.use("/api/orders", orderRoutes);


// ========================================
// PORT
// ========================================

const PORT = process.env.PORT || 5000;


// ========================================
// START SERVER
// ========================================

async function startServer() {
  try {

    // Connect and synchronize database
    await sequelize.sync();

    console.log("Database connected successfully.");

    // Start server
    app.listen(PORT, () => {
      console.log(
        `Server running on http://localhost:${PORT}`
      );
    });

  } catch (error) {

    console.error(
      "Unable to connect to database:",
      error
    );

  }
}


// Start application
startServer();