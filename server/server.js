const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

// Import database connection
const connectDB = require("./config/db");

// Import middleware
const logger = require("./middleware/logger");

// Import routes
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const userRoutes = require("./routes/userRoutes");

// Connect to MongoDB
connectDB();

const app = express();

// Built-in & third-party middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Custom middleware
app.use(logger);

// Root & health-check routes
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to DevTrack API",
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    application: "DevTrack",
  });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);

// Handle unknown routes (404 fallback)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`DevTrack server running on port ${PORT}`);
});