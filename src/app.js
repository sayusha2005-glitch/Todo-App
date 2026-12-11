
const express = require("express");
const cors = require("cors");

const taskRoutes = require("./routes/taskRoutes");

const {
  notFound,
  errorHandler
} = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Collaborative To-Do List REST API is running"
  });
});

// Temporary route to test 500 Internal Server Error
app.get("/api/test-error", (req, res, next) => {
  const error = new Error("Test internal server error");
  next(error);
});

// Task API routes
app.use("/api/tasks", taskRoutes);

// Handle undefined routes
app.use(notFound);

// Centralized error handling
app.use(errorHandler);

module.exports = app;
