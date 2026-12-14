const express = require("express");
const { checkDatabaseConnection } = require("./config/database");

const app = express();

// Global middlewares
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "E-commerce API is running!",
  });
});

// Health check route
app.get("/health", async (req, res) => {
  try {
    await checkDatabaseConnection();

    res.status(200).json({
      success: true,
      status: "healthy",
      database: "connected",
    });
  } catch (error) {
    console.error("Database health check failed:", error.message);

    res.status(503).json({
      success: false,
      status: "unhealthy",
      database: "disconnected",
    });
  }
});

module.exports = app;
