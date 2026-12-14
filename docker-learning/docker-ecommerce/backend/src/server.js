const app = require("./app");
const env = require("./config/env");

const server = app.listen(env.port, "0.0.0.0", () => {
  console.log(`E-commerce API running on port ${env.port}`);
});

// Graceful shutdown
const shutdown = (signal) => {
  console.log(`${signal} received. Shutting down server...`);

  server.close(() => {
    console.log("HTTP server closed.");
    process.exit(0);
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
